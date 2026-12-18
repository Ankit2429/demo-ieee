"use client"

/**
 * MediaLightbox — a fullscreen viewer for a list of photos and videos.
 *
 * Photos: zoom with the wheel, pinch, double-click/double-tap or the +/- buttons; drag to pan when zoomed.
 * Videos: open from 0:00 with sound and the full player (play/pause, seek, volume, speed, fullscreen).
 * Keys: Esc closes, ←/→ step, +/-/0 zoom.
 *
 * Dependencies: react, motion, lucide-react.
 */

import * as React from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeftIcon, ChevronRightIcon, RotateCcwIcon, XIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react"

export type LightboxItem = {
  src: string
  full?: string
  type?: "image" | "video"
  title: string
}

export interface MediaLightboxProps {
  items: LightboxItem[]
  /** The open item, or null when closed. */
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}

const MIN = 1
const MAX = 6

type View = { s: number; x: number; y: number }

const subscribeNothing = () => () => {}
const isClient = () => true
const isServer = () => false

const clampScale = (s: number) => Math.min(MAX, Math.max(MIN, s))

/** Zooms to `next` keeping the point (cx, cy), measured from the stage centre, under the pointer. */
const zoomAround = (v: View, next: number, cx: number, cy: number): View => {
  const s = clampScale(next)
  if (s === 1) return { s: 1, x: 0, y: 0 }
  const k = s / v.s
  return { s, x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k }
}

const btn =
  "flex size-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-[#fb0000] hover:text-[#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40"

function ZoomImage({ src, alt, onZoomChange }: { src: string; alt: string; onZoomChange: (zoomed: boolean) => void }) {
  const stageRef = React.useRef<HTMLDivElement>(null)
  const [view, setView] = React.useState<View>({ s: 1, x: 0, y: 0 })
  const pointers = React.useRef(new Map<number, { x: number; y: number }>())
  const pinch = React.useRef<{ d: number; s: number } | null>(null)
  const lastTap = React.useRef(0)
  const [gesturing, setGesturing] = React.useState(false)

  React.useEffect(() => onZoomChange(view.s > 1.01), [view.s, onZoomChange])
  React.useEffect(() => () => onZoomChange(false), [onZoomChange])

  const centreOf = (clientX: number, clientY: number) => {
    const r = stageRef.current?.getBoundingClientRect()
    if (!r) return { cx: 0, cy: 0 }
    return { cx: clientX - (r.left + r.width / 2), cy: clientY - (r.top + r.height / 2) }
  }

  // wheel zoom needs a non-passive listener to stop the page scrolling
  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const { cx, cy } = centreOf(e.clientX, e.clientY)
      const factor = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0018))
      setView((v) => zoomAround(v, v.s * factor, cx, cy))
    }
    stage.addEventListener("wheel", onWheel, { passive: false })
    return () => stage.removeEventListener("wheel", onWheel)
  }, [])

  // keyboard zoom
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "+" || e.key === "=") setView((v) => zoomAround(v, v.s * 1.4, 0, 0))
      else if (e.key === "-" || e.key === "_") setView((v) => zoomAround(v, v.s / 1.4, 0, 0))
      else if (e.key === "0") setView({ s: 1, x: 0, y: 0 })
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    setGesturing(true)
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), s: view.s }
    }
    // double-tap / double-click toggles between fit and 2.5×
    if (pointers.current.size === 1) {
      const now = performance.now()
      if (now - lastTap.current < 300) {
        const { cx, cy } = centreOf(e.clientX, e.clientY)
        setView((v) => (v.s > 1.01 ? { s: 1, x: 0, y: 0 } : zoomAround(v, 2.5, cx, cy)))
        lastTap.current = 0
      } else {
        lastTap.current = now
      }
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId)
    if (!prev) return
    const next = { x: e.clientX, y: e.clientY }
    pointers.current.set(e.pointerId, next)
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()]
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      const { cx, cy } = centreOf((a.x + b.x) / 2, (a.y + b.y) / 2)
      const target = (pinch.current.s * d) / Math.max(1, pinch.current.d)
      setView((v) => zoomAround(v, target, cx, cy))
    } else if (pointers.current.size === 1) {
      const dx = next.x - prev.x
      const dy = next.y - prev.y
      setView((v) => (v.s > 1 ? { ...v, x: v.x + dx, y: v.y + dy } : v))
    }
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    if (pointers.current.size === 0) setGesturing(false)
  }

  return (
    <>
      <div
        ref={stageRef}
        className="relative flex h-full w-full touch-none items-center justify-center overflow-hidden select-none"
        style={{ cursor: view.s > 1 ? "grab" : "zoom-in" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="max-h-[82vh] max-w-[92vw] object-contain shadow-2xl"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
            transition: gesturing ? "none" : "transform 180ms ease-out",
          }}
        />
      </div>

      <div className="pointer-events-auto absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/50 p-1.5 backdrop-blur">
        <button type="button" className={btn} aria-label="Zoom out" disabled={view.s <= MIN} onClick={() => setView((v) => zoomAround(v, v.s / 1.4, 0, 0))}>
          <ZoomOutIcon className="size-5" />
        </button>
        <span className="w-14 text-center font-mono text-sm text-white tabular-nums">{Math.round(view.s * 100)}%</span>
        <button type="button" className={btn} aria-label="Zoom in" disabled={view.s >= MAX} onClick={() => setView((v) => zoomAround(v, v.s * 1.4, 0, 0))}>
          <ZoomInIcon className="size-5" />
        </button>
        <button type="button" className={btn} aria-label="Reset zoom" disabled={view.s === 1} onClick={() => setView({ s: 1, x: 0, y: 0 })}>
          <RotateCcwIcon className="size-5" />
        </button>
      </div>
    </>
  )
}

export function MediaLightbox({ items, index, onClose, onIndex }: MediaLightboxProps) {
  // true only in the browser, so the portal never renders on the server
  const mounted = React.useSyncExternalStore(subscribeNothing, isClient, isServer)
  const [zoomed, setZoomed] = React.useState(false)
  const closeRef = React.useRef<HTMLButtonElement>(null)

  const isOpen = index !== null
  const item = isOpen ? items[index] : null
  const count = items.length

  const step = React.useCallback(
    (d: number) => {
      if (index === null || !count) return
      onIndex((index + d + count) % count)
    },
    [index, count, onIndex],
  )

  React.useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      // arrows step through items unless a zoomed photo or a focused video player wants them
      else if (!zoomed && !(e.target instanceof HTMLVideoElement)) {
        if (e.key === "ArrowRight") step(1)
        else if (e.key === "ArrowLeft") step(-1)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen, onClose, step, zoomed])

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {item && index !== null ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[1000] flex flex-col bg-[#0a0a0a]/95 text-white"
          style={{ fontFamily: "'Archivo', ui-sans-serif, system-ui, sans-serif" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="relative z-10 flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/60 uppercase">
                {item.type === "video" ? "Video" : "Photo"} · {index + 1} / {count}
              </p>
              <p className="truncate text-xl font-black tracking-tight uppercase [font-stretch:62%] sm:text-3xl">{item.title}</p>
            </div>
            <button ref={closeRef} type="button" className={btn} aria-label="Close" onClick={onClose}>
              <XIcon className="size-5" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <AnimatePresence mode="wait" initial>
              <motion.div
                key={index}
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {item.type === "video" ? (
                  <video
                    // a fresh element every time it opens, so it always starts at 0:00
                    key={`v-${index}`}
                    src={item.full ?? item.src}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    onLoadedMetadata={(e) => {
                      e.currentTarget.currentTime = 0
                    }}
                    className="max-h-[78vh] max-w-[92vw] bg-black shadow-2xl"
                  />
                ) : (
                  <ZoomImage key={`i-${index}`} src={item.full ?? item.src} alt={item.title} onZoomChange={setZoomed} />
                )}
              </motion.div>
            </AnimatePresence>

            {count > 1 ? (
              <>
                <button type="button" className={`${btn} absolute top-1/2 left-3 z-10 -translate-y-1/2 sm:left-6`} aria-label="Previous" onClick={() => step(-1)}>
                  <ChevronLeftIcon className="size-6" />
                </button>
                <button type="button" className={`${btn} absolute top-1/2 right-3 z-10 -translate-y-1/2 sm:right-6`} aria-label="Next" onClick={() => step(1)}>
                  <ChevronRightIcon className="size-6" />
                </button>
              </>
            ) : null}
          </div>
          {item.type === "video" ? <div className="h-6" /> : <div className="h-20" />}
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}

export default MediaLightbox
