"use client"

import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"
import { ArrowUpRightIcon, CalendarIcon, GlobeIcon, MapPinIcon, ZapIcon } from "lucide-react"
import ClothWorksGallery from "@/components/ui/cloth-works-gallery"
import { Glitch, Lightning } from "@/components/hackvolt/fx"
import { EVENT, GALLERY, NAV, SCHEDULE, SOCIALS } from "@/lib/event"

const EASE = [0.22, 1, 0.36, 1] as const

// lucide dropped brand icons, so these three are drawn in its 24px / 2px-stroke style
const glyph = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg {...glyph} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

function XGlyph({ className }: { className?: string }) {
  return (
    <svg {...glyph} className={className} aria-hidden="true">
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  )
}

function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg {...glyph} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </svg>
  )
}

const ICONS: Record<(typeof SOCIALS)[number]["key"], (p: { className?: string }) => ReactNode> = {
  website: ({ className }) => <GlobeIcon className={className} aria-hidden="true" />,
  instagram: InstagramGlyph,
  x: XGlyph,
  linkedin: LinkedInGlyph,
}

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

const condensed = "font-black uppercase leading-[0.86] tracking-[-0.02em] [font-stretch:62%]"

/** Small label above a section heading: a short red rule, then the word. */
function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-white/55 uppercase">
      <span className="h-[2px] w-6 bg-[var(--hv-accent)]" aria-hidden="true" />
      {children}
    </p>
  )
}

/** A red band of text running nonstop across the page. */
function Marquee() {
  const reduce = useReducedMotion()
  const words = ["24 hours", "Full charge", EVENT.name, "Build", "Ship", "Demo"]
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-8">
          <span className={`${condensed} text-5xl sm:text-7xl`}>{w}</span>
          <ZapIcon className="size-8 fill-current sm:size-10" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="relative -mx-4 -rotate-1 overflow-hidden border-y-2 border-black bg-[var(--hv-accent)] py-4 text-[#0a0a0a]" aria-hidden="true">
      <motion.div
        className="flex w-max"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {row}
        {row}
      </motion.div>
    </div>
  )
}

/** The section that rides up over the hero: the marquee and the event description. */
export function AboutPanel() {
  return (
    <div id="about" className="relative isolate scroll-mt-0 py-20">
      <Lightning className="-z-10 opacity-70" minGap={3000} maxGap={7000} />
      <Marquee />
      <div className="mx-auto w-full max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <Reveal>
            <SectionLabel>About</SectionLabel>
            <h2 className={`${condensed} text-[clamp(3.25rem,9vw,7.5rem)]`}>
              <Glitch text="24 hours" />
              <br />
              to make it
              <br />
              <span className="bg-[var(--hv-accent)] px-[0.12em] text-white">work.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6">
            <p className="text-lg leading-relaxed text-white/75 sm:text-xl">{EVENT.description}</p>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm">
                <CalendarIcon className="size-4 text-[var(--hv-accent)]" aria-hidden="true" />
                {EVENT.dateLabel}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm">
                <MapPinIcon className="size-4 text-[var(--hv-accent)]" aria-hidden="true" />
                {EVENT.venueLabel}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}

/** The cloth gallery as the home page's photo + video section. */
function GallerySection() {
  return (
    <section id="gallery" aria-label="Gallery">
      <ClothWorksGallery
        theme="dark"
        height="min(100svh, 920px)"
        works={GALLERY}
        drift={70}
        wheelCapture={false}
        links={[{ label: "Gallery", href: "/gallery", active: true }]}
        cta={{ label: "Open full gallery", href: "/gallery" }}
      />
    </section>
  )
}

/** The 24 hours as a timeline. On wide screens it reads left to right like a charge bar. */
function Schedule() {
  const reduce = useReducedMotion()
  return (
    <section id="schedule" className="mx-auto w-full max-w-7xl scroll-mt-8 px-5 pt-24 sm:px-8 sm:pt-32">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel>Schedule</SectionLabel>
          <h2 className={`${condensed} text-[clamp(2.75rem,7vw,5.5rem)]`}>How the night runs</h2>
        </div>
        <p className="max-w-sm text-sm text-white/60">Times are counted from when the clock starts. Exact times go up here once the date is fixed.</p>
      </Reveal>
      <ol className="grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-6">
        {SCHEDULE.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
            className="group relative border-b border-white/15 py-6 pr-6 lg:border-r lg:border-b-0 lg:pl-5 lg:first:pl-0 lg:last:border-r-0"
          >
            {/* the bar fills up the timeline on hover */}
            <span className="absolute -top-px left-0 h-[3px] w-0 bg-[var(--hv-accent)] transition-[width] duration-500 group-hover:w-full" aria-hidden="true" />
            <p className="font-mono text-xs tracking-[0.16em] text-[var(--hv-accent)] uppercase">{s.at}</p>
            <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

function Connect() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionLabel>Follow along</SectionLabel>
          <h2 className={`${condensed} text-[clamp(2.75rem,7vw,5.5rem)]`}>
            Find <span className="text-[var(--hv-accent)]">BEC IEEE</span>
          </h2>
        </div>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {SOCIALS.map((s, i) => {
          const Icon = ICONS[s.key]
          return (
            <Reveal key={s.key} delay={(i % 2) * 0.08}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="Open"
                className="group relative isolate flex items-center justify-between gap-6 overflow-hidden border border-white/15 p-6 transition-colors duration-300 hover:border-[var(--hv-accent)] hover:text-[#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-8"
              >
                <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[var(--hv-accent)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                <span className="flex items-center gap-5">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[var(--hv-accent)] text-white transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#0a0a0a]">
                    <Icon className="size-7" />
                  </span>
                  <span>
                    <span className={`${condensed} block text-3xl sm:text-4xl`}>{s.label}</span>
                    <span className="mt-1 block font-mono text-sm opacity-70">{s.handle}</span>
                  </span>
                </span>
                <ArrowUpRightIcon className="size-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
              </a>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden border-y border-white/10 bg-[#111111] px-5 py-24 sm:px-8 sm:py-32">
      <Lightning className="-z-10" minGap={1100} maxGap={3200} />
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
        <h2 className={`${condensed} text-[clamp(3.5rem,10vw,8.5rem)]`}>
          Got a team?
          <br />
          <span className="text-[var(--hv-accent)]">
            <Glitch text="Register it." delay={1.2} />
          </span>
        </h2>
        <a
          href="/register"
          data-cursor-label="One form, no login"
          className="group inline-flex h-16 items-center gap-3 rounded-full bg-[var(--hv-accent)] px-9 text-lg font-semibold text-[#0a0a0a] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
        >
          Register your team
          <ArrowUpRightIcon className="size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  )
}

/** Footer from the scroll-animation component: a giant gradient word sinking behind a domed black base. */
export function SiteFooter() {
  return (
    <footer className="group overflow-hidden bg-[#06060e]">
      <p
        aria-hidden="true"
        className="translate-y-[0.18em] bg-gradient-to-r from-neutral-400 to-neutral-800 bg-clip-text text-center text-[22vw] leading-[100%] font-black text-transparent uppercase transition-all duration-700 ease-out [font-stretch:62%] group-hover:from-[var(--hv-accent)] group-hover:to-neutral-700"
      >
        {EVENT.name}
      </p>
      <div className="relative z-10 rounded-t-[50%_100px] bg-black px-5 pt-16 pb-10 text-white sm:rounded-t-[50%_160px] sm:px-8 sm:pt-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 text-center">
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[var(--hv-accent)]">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-3">
            {SOCIALS.map((s) => {
              const Icon = ICONS[s.key]
              return (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${EVENT.organiser} on ${s.label}`}
                  className="flex size-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-[var(--hv-accent)] hover:bg-[var(--hv-accent)] hover:text-[#0a0a0a]"
                >
                  <Icon className="size-5" />
                </a>
              )
            })}
          </div>
          <p className="font-mono text-xs text-white/40">
            © {EVENT.year} {EVENT.organiser} · {EVENT.tagline}
          </p>
        </div>
      </div>
    </footer>
  )
}

/** Everything on the home page after the hero + about scroll scene. */
export function HomeSections() {
  return (
    <>
      <Schedule />
      <GallerySection />
      <Connect />
      <CallToAction />
      <SiteFooter />
    </>
  )
}

export default HomeSections
