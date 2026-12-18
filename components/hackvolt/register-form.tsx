"use client"

/**
 * Registration form, no login. Each submission is emailed to EVENT.registrationEmail through FormSubmit
 * (https://formsubmit.co), which needs no account or key. The very first submission sends a one-time
 * "Activate form" email to that inbox; once it's clicked, every registration arrives as a neat table.
 */

import { useState } from "react"
import type { FormEvent, ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRightIcon, CheckIcon, LoaderCircleIcon } from "lucide-react"
import { EVENT } from "@/lib/event"

const FAILED = "That didn't go through. Check your connection and try again. Your answers are still filled in."
const NOT_ACTIVE = "Registrations aren't switched on yet. The organisers have been told, so please try again a little later."

type Status ={ kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string }

const input =
  "h-12 w-full border-0 border-b-2 border-white/20 bg-transparent px-0 text-lg outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-[var(--hv-accent)]"

function Field({ label, htmlFor, children, hint }: { label: string; htmlFor: string; children: ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export function RegisterForm() {
  const reduce = useReducedMotion()
  const [status, setStatus] = useState<Status>({ kind: "idle" })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fields = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    // a bot filled the hidden field: pretend it worked and send nothing
    if (fields._honey) {
      form.reset()
      setStatus({ kind: "done" })
      return
    }
    const payload = {
      ...fields,
      _subject: `${EVENT.name} registration: ${fields.team || fields.name}`,
      _template: "table",
      _captcha: "false",
    }

    setStatus({ kind: "sending" })
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EVENT.registrationEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      })
      const json = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string }
      const ok = json.success === true || json.success === "true"
      if (!res.ok || !ok) {
        // Until the inbox owner clicks FormSubmit's one-time "Activate Form" link, every submission is refused like this
        if (/activat/i.test(json.message ?? "")) throw new Error(NOT_ACTIVE)
        throw new Error(json.message || FAILED)
      }
      form.reset()
      setStatus({ kind: "done" })
    } catch (err) {
      // fetch itself throws a TypeError when the network is down or the request is blocked
      const message = err instanceof Error && !(err instanceof TypeError) ? err.message : FAILED
      setStatus({ kind: "error", message })
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status.kind === "done" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-start gap-6 border border-white/15 bg-[#111111] p-8 sm:p-10"
          role="status"
        >
          <motion.span
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
            className="flex size-16 items-center justify-center rounded-full bg-[var(--hv-accent)] text-white"
          >
            <CheckIcon className="size-8" strokeWidth={3} aria-hidden="true" />
          </motion.span>
          <h2 className="text-5xl leading-[0.9] font-black uppercase [font-stretch:62%]">You&apos;re in.</h2>
          <p className="text-lg text-foreground/80">
            We&apos;ve got your team&apos;s registration. Watch your inbox (and the spam folder) for an email from {EVENT.organiser} before the event.
          </p>
          <button
            type="button"
            onClick={() => setStatus({ kind: "idle" })}
            className="font-medium underline decoration-[var(--hv-accent)] decoration-[3px] underline-offset-[6px]"
          >
            Register another team
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-7 sm:grid-cols-2"
        >
          {/* spam trap: real people never see or fill this */}
          <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <Field label="Full name *" htmlFor="name">
            <input id="name" name="name" required autoComplete="name" className={input} placeholder="Ada Lovelace" />
          </Field>
          <Field label="Email *" htmlFor="email">
            <input id="email" name="email" type="email" required autoComplete="email" className={input} placeholder="you@college.edu" />
          </Field>
          <Field label="Phone *" htmlFor="phone">
            <input id="phone" name="phone" type="tel" required autoComplete="tel" className={input} placeholder="+91 98765 43210" />
          </Field>
          <Field label="College / institution *" htmlFor="college">
            <input id="college" name="college" required autoComplete="organization" className={input} />
          </Field>
          <Field label="Year & branch" htmlFor="year">
            <input id="year" name="year" className={input} placeholder="2nd year, ECE" />
          </Field>
          <Field label="IEEE member?" htmlFor="ieee">
            <select id="ieee" name="ieee_member" defaultValue="No" className={input}>
              <option>No</option>
              <option>Yes</option>
            </select>
          </Field>
          <Field label="Team name *" htmlFor="team">
            <input id="team" name="team" required className={input} placeholder="Short Circuit" />
          </Field>
          <Field label="Team size *" htmlFor="size">
            <select id="size" name="team_size" required defaultValue="" className={input}>
              <option value="" disabled>
                Choose…
              </option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Teammates (name and email, one per line)" htmlFor="members">
              <textarea id="members" name="teammates" rows={3} className={`${input} h-auto resize-y py-3`} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="What do you want to build?" htmlFor="idea" hint="Optional. A line or two is plenty, and you can change your mind on the day.">
              <textarea id="idea" name="idea" rows={3} className={`${input} h-auto resize-y py-3`} />
            </Field>
          </div>

          <label className="flex items-start gap-3 text-sm sm:col-span-2">
            <input type="checkbox" name="agreed_to_rules" value="Yes" required className="mt-0.5 size-5 accent-[var(--hv-accent)]" />
            <span>I&apos;ll follow the event rules and code of conduct, and I&apos;m okay with being contacted about {EVENT.name}.</span>
          </label>

          <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
            <button
              type="submit"
              data-cursor-label="Send it"
              disabled={status.kind === "sending"}
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-[var(--hv-accent)] px-8 text-lg font-semibold text-[#0a0a0a] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60"
            >
              {status.kind === "sending" ? (
                <>
                  Sending
                  <LoaderCircleIcon className="size-5 animate-spin" aria-hidden="true" />
                </>
              ) : (
                <>
                  Submit registration
                  <ArrowUpRightIcon className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </>
              )}
            </button>
            {status.kind === "error" ? (
              <p role="alert" className="text-sm font-medium text-[var(--hv-accent)]">
                {status.message}
              </p>
            ) : null}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

export default RegisterForm
