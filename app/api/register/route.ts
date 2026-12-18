/**
 * POST /api/register: emails one registration to EVENT.registrationEmail.
 *
 * Sends through Gmail with an App Password, set in environment variables (never in code):
 *   GMAIL_USER          the Gmail address that sends the mail (can be greatmacro24@gmail.com itself)
 *   GMAIL_APP_PASSWORD  a 16-character App Password for that account (Google Account > Security > App passwords)
 * Locally these go in .env.local; on Vercel, in Project Settings > Environment Variables.
 */

import nodemailer from "nodemailer"
import { EVENT } from "@/lib/event"

/** The form fields, in the order they appear in the email. */
const FIELDS = [
  ["team", "Team name"],
  ["team_size", "Team size"],
  ["name", "Full name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["college", "College / institution"],
  ["year", "Year & branch"],
  ["ieee_member", "IEEE member"],
  ["teammates", "Teammates"],
  ["idea", "Idea"],
  ["agreed_to_rules", "Agreed to rules"],
] as const

type Key = (typeof FIELDS)[number][0]
const REQUIRED: Key[] = ["name", "email", "phone", "college", "team", "team_size", "agreed_to_rules"]
const MAX_LENGTH = 2000

// Light protection against someone hammering the endpoint: 5 registrations per minute per address.
// (Per server instance; good enough to stop accidental double-clicks and simple scripts.)
const recent = new Map<string, number[]>()
function tooMany(ip: string) {
  const now = Date.now()
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 60_000)
  hits.push(now)
  recent.set(ip, hits)
  return hits.length > 5
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string)

const fail = (status: number, message: string) => Response.json({ ok: false, message }, { status })

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  if (tooMany(ip)) return fail(429, "Too many attempts. Wait a minute and try again.")

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return fail(400, "That request didn't look right. Refresh the page and try again.")
  }

  // spam trap: bots fill the hidden field. Say yes, send nothing.
  if (typeof body._honey === "string" && body._honey) return Response.json({ ok: true })

  const data = {} as Record<Key, string>
  for (const [key] of FIELDS) {
    const raw = body[key]
    data[key] = typeof raw === "string" ? raw.trim().slice(0, MAX_LENGTH) : ""
  }
  const missing = REQUIRED.filter((k) => !data[k])
  if (missing.length) {
    const labels = missing.map((k) => FIELDS.find(([f]) => f === k)?.[1]).join(", ")
    return fail(400, `Please fill in: ${labels}.`)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return fail(400, "That email address doesn't look right.")

  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "")
  if (!user || !pass) {
    console.error("[register] GMAIL_USER / GMAIL_APP_PASSWORD are not set, so the registration could not be emailed.")
    return fail(503, "Registrations aren't switched on yet. Please try again a little later.")
  }

  const rows = FIELDS.map(([key, label]) => [label, data[key] || "-"] as const)
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n")
  const html = `
    <h2 style="font-family:Arial,sans-serif;margin:0 0 12px">New ${escapeHtml(EVENT.name)} registration</h2>
    <table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><th align="left" valign="top" style="border:1px solid #ddd;background:#f6f6f6">${escapeHtml(label)}</th><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#888">Reply to this email to answer ${escapeHtml(data.name)} directly.</p>`

  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 20_000,
    })
    await transport.sendMail({
      from: `${EVENT.name} registrations <${user}>`,
      to: EVENT.registrationEmail,
      replyTo: `${data.name.replace(/[<>"]/g, "")} <${data.email}>`,
      subject: `${EVENT.name} registration: ${data.team} (${data.name})`,
      text,
      html,
    })
    return Response.json({ ok: true })
  } catch (err) {
    console.error("[register] sending failed:", err)
    return fail(502, "We couldn't send your registration just now. Please try again in a minute.")
  }
}
