import type { Metadata } from "next"
import Link from "next/link"
import RegisterForm from "@/components/hackvolt/register-form"
import { SiteFooter } from "@/components/hackvolt/home-sections"
import { EVENT, NAV } from "@/lib/event"

export const metadata: Metadata = {
  title: "Register · HackVolt",
  description: "Register your team for HackVolt. No login needed.",
}

const condensed = "font-black uppercase leading-[0.86] tracking-[-0.02em] [font-stretch:62%]"

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <header className="border-b border-border">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className={`${condensed} text-2xl [font-stretch:75%]`}>
            {EVENT.name}
            <span className="text-[var(--hv-accent)]">.</span>
          </Link>
          <ul className="flex gap-5 text-sm">
            {NAV.filter((l) => ["Home", "Gallery", "Register"].includes(l.label)).map((l) => (
              <li key={l.href}>
                <a href={l.href} className={l.href === "/register" ? "font-semibold text-[var(--hv-accent)]" : "hover:text-[var(--hv-accent)]"}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-7xl flex-1 gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
        <div className="lg:sticky lg:top-12 lg:self-start">
          <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-white/55 uppercase">
            <span className="h-[2px] w-6 bg-[var(--hv-accent)]" aria-hidden="true" />
            Registration
          </p>
          <h1 className={`${condensed} text-[clamp(3.5rem,9vw,8rem)]`}>
            Register
            <br />
            your
            <br />
            <span className="bg-[var(--hv-accent)] px-[0.12em] text-white">team.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg text-foreground/80">
            One person fills this in for the whole team. No account needed. We&apos;ll email whoever registers with the details closer to the date.
          </p>
          <ul className="mt-8 space-y-2 font-mono text-sm text-white/60">
            <li>{EVENT.dateLabel}</li>
            <li>{EVENT.venueLabel}</li>
            <li>
              Questions?{" "}
              <a href={EVENT.instagram} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-[var(--hv-accent)] underline-offset-4">
                Message @bec_ieee
              </a>
            </li>
          </ul>
        </div>
        <RegisterForm />
      </section>

      <SiteFooter />
    </main>
  )
}
