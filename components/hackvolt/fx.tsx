"use client"

/**
 * HackVolt effects, all built around the "volt / full charge" idea:
 *  - ChargeMeter: a battery on the right edge that charges with page scroll and flashes FULL CHARGE at the bottom
 *  - Lightning: random electric arcs crackling across a section's background
 *  - Glitch: text that RGB-splits now and then, and on hover
 * Everything switches off under prefers-reduced-motion.
 */

import { useEffect, useRef, useState } from "react"
import type { CSSProperties, ReactNode } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { ZapIcon } from "lucide-react"

/* ---------------------------------------------------------------- charge meter */

export function ChargeMeter() {
  const { scrollYProgress } = useScroll()
  const level = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const height = useTransform(level, [0, 1], ["0%", "100%"])
  const [pct, setPct] = useState(0)
  useMotionValueEvent(level, "change", (v) => setPct(Math.min(100, Math.max(0, Math.round(v * 100)))))
  const full = pct >= 99

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 right-4 z-[90] hidden -translate-y-1/2 flex-col items-center gap-2 md:flex"
    >
      <span className="h-1.5 w-3 rounded-t-sm bg-white/60" />
      <div className={`relative h-28 w-8 rounded-md border-2 p-[3px] transition-colors ${full ? "border-[var(--hv-accent)]" : "border-white/60"}`}>
        <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-white/5">
          <motion.div
            className="absolute inset-x-0 bottom-0 bg-[var(--hv-accent)]"
            style={{ height, boxShadow: full ? "0 0 18px 4px rgb(251 0 0 / .7)" : "0 0 10px rgb(251 0 0 / .45)" }}
          />
          {/* level ticks */}
          {[25, 50, 75].map((t) => (
            <span key={t} className="absolute inset-x-0 h-px bg-black/40" style={{ bottom: `${t}%` }} />
          ))}
        </div>
        <ZapIcon
          className={`absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 fill-current ${full ? "animate-pulse text-white" : "text-white/80"}`}
        />
      </div>
      <span className={`font-mono text-[10px] tabular-nums ${full ? "text-[var(--hv-accent)]" : "text-white/60"}`}>{pct}%</span>
      <span
        className={`font-mono text-[9px] tracking-[0.2em] text-[var(--hv-accent)] uppercase transition-opacity duration-300 [writing-mode:vertical-rl] ${full ? "opacity-100" : "opacity-0"}`}
      >
        Full charge
      </span>
    </div>
  )
}

/* ---------------------------------------------------------------- lightning */

type Bolt = { pts: [number, number][]; branches: [number, number][][]; born: number }

/** Jagged line from a to b by midpoint displacement. */
function arc(a: [number, number], b: [number, number], spread: number, depth: number): [number, number][] {
  if (depth === 0) return [a, b]
  const mx = (a[0] + b[0]) / 2 + (Math.random() - 0.5) * spread
  const my = (a[1] + b[1]) / 2 + (Math.random() - 0.5) * spread
  const m: [number, number] = [mx, my]
  return [...arc(a, m, spread / 2, depth - 1).slice(0, -1), ...arc(m, b, spread / 2, depth - 1)]
}

export function Lightning({ className, minGap = 1400, maxGap = 4200 }: { className?: string; minGap?: number; maxGap?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reduce) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let w = 1
    let h = 1
    let dpr = 1
    const bolts: Bolt[] = []
    let raf = 0
    let timer = 0
    let visible = false

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, r.width)
      h = Math.max(1, r.height)
      canvas.width = w * dpr
      canvas.height = h * dpr
    }

    const strike = () => {
      const fromTop = Math.random() < 0.6
      const a: [number, number] = fromTop ? [Math.random() * w, -10] : [-10, Math.random() * h]
      const b: [number, number] = fromTop ? [a[0] + (Math.random() - 0.5) * w * 0.5, h * (0.5 + Math.random() * 0.5)] : [w + 10, Math.random() * h]
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      const pts = arc(a, b, len * 0.28, 7)
      const branches: [number, number][][] = []
      for (let i = 0; i < 3; i++) {
        const s = pts[Math.floor(Math.random() * pts.length * 0.8)]
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + (Math.random() - 0.5) * 1.6
        const bl = len * (0.12 + Math.random() * 0.18)
        branches.push(arc(s, [s[0] + Math.cos(ang) * bl, s[1] + Math.sin(ang) * bl], bl * 0.35, 5))
      }
      bolts.push({ pts, branches, born: performance.now() })
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const path = (pts: [number, number][]) => {
      ctx.beginPath()
      ctx.moveTo(pts[0][0], pts[0][1])
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1])
    }

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      for (let i = bolts.length - 1; i >= 0; i--) {
        const age = now - bolts[i].born
        if (age > 520) bolts.splice(i, 1)
      }
      for (const bolt of bolts) {
        const age = now - bolt.born
        // a quick flash, a flicker, then a fade
        const flicker = age < 60 ? 1 : age < 110 ? 0.25 : age < 170 ? 0.9 : Math.max(0, 1 - (age - 170) / 350)
        ctx.lineJoin = "round"
        ctx.shadowColor = "rgba(251,0,0,1)"
        ctx.shadowBlur = 24
        ctx.strokeStyle = `rgba(251,30,30,${0.8 * flicker})`
        ctx.lineWidth = 4
        path(bolt.pts)
        ctx.stroke()
        ctx.shadowBlur = 8
        ctx.strokeStyle = `rgba(255,235,235,${flicker})`
        ctx.lineWidth = 1.4
        path(bolt.pts)
        ctx.stroke()
        ctx.lineWidth = 1
        ctx.strokeStyle = `rgba(251,60,60,${0.6 * flicker})`
        for (const br of bolt.branches) {
          path(br)
          ctx.stroke()
        }
      }
      ctx.shadowBlur = 0
      raf = bolts.length ? requestAnimationFrame(draw) : 0
    }

    const schedule = () => {
      timer = window.setTimeout(() => {
        if (visible && !document.hidden) strike()
        schedule()
      }, minGap + Math.random() * (maxGap - minGap))
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(canvas)
    schedule()
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [reduce, minGap, maxGap])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`} />
}

/* ---------------------------------------------------------------- glitch */

/** One line of text that RGB-splits every few seconds and while hovered. `delay` staggers lines. */
export function Glitch({ children, text, delay = 0, className }: { children?: ReactNode; text: string; delay?: number; className?: string }) {
  return (
    <span data-text={text} className={`hv-glitch ${className ?? ""}`} style={{ "--hv-glitch-delay": `${delay}s` } as CSSProperties}>
      {children ?? text}
    </span>
  )
}
