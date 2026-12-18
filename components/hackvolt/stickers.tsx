/**
 * Stickers for the HackVolt headline "24 HOURS. / FULL CHARGE.": each letter pops one on hover or tap.
 * Same illustration style as the Uproar demo (200×140, near-black strokes, accent fills via uproar-fill-accent).
 */

import type { ReactNode } from "react"
import type { UproarSticker } from "@/components/ui/uproar-marketing-hero"

const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 200 140" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const LaptopArt = (
  <Art>
    <rect x="44" y="20" width="112" height="76" rx="6" fill="#fff" />
    <rect x="54" y="30" width="92" height="56" rx="2" className="fill-current" />
    <path d="m70 48-8 10 8 10M130 48l8 10-8 10" stroke="#fff" strokeWidth={4} />
    <path d="m108 44-16 28" className="uproar-stroke-accent" strokeWidth={5} />
    <path d="M24 104h152l-10 16H34Z" fill="#fff" />
    <path d="M86 110h28" strokeWidth={3} />
    <path d="M170 18l8-8M176 34h12M22 24l-8-6" strokeWidth={3} />
  </Art>
)

const CoffeeArt = (
  <Art>
    <path d="M58 56h72l-8 70H66Z" fill="#fff" />
    <path d="M60 74h68l-2 18H62Z" className="uproar-fill-accent" />
    <path d="M130 70h10a14 14 0 0 1 0 28h-14" />
    <path d="M52 56h84" strokeWidth={6} />
    <path d="M80 18q-8 10 0 20t0 20M100 14q-8 10 0 20t0 20M120 18q-8 10 0 20" strokeWidth={3.5} />
    <path d="M166 40l10-6M168 60h12" strokeWidth={3} />
  </Art>
)

const BoltArt = (
  <Art>
    <circle cx="100" cy="72" r="54" fill="#fff" />
    <path d="M112 16 66 80h30l-10 46 48-66h-30Z" className="uproar-fill-accent" />
    <path d="M34 36l-10-8M28 70H12M34 106l-10 8M166 36l10-8M172 70h16M166 106l10 8" strokeWidth={3.5} />
  </Art>
)

const TrophyArt = (
  <Art>
    <path d="M64 20h72v34a36 36 0 0 1-72 0Z" className="uproar-fill-accent" />
    <path d="M64 30H46q0 30 22 34M136 30h18q0 30-22 34" />
    <path d="M92 88h16v18H92Z" fill="#fff" />
    <rect x="70" y="106" width="60" height="18" rx="3" className="fill-current" />
    <path d="m100 34 5 10 11 1-8 7 2 11-10-6-10 6 2-11-8-7 11-1Z" fill="#fff" strokeWidth={2.5} />
    <path d="M30 18l6 8M170 18l-6 8M22 46h10M178 46h-10" strokeWidth={3} />
  </Art>
)

const CursorArt = (
  <Art>
    <rect x="92" y="14" width="92" height="62" rx="8" className="uproar-fill-accent" />
    <path d="m128 32 24 13-24 13Z" fill="#fff" />
    <path d="M100 66h40" stroke="#fff" strokeWidth={3} />
    <path d="M64 40v88l22-22 16 32 15-8-16-31h32Z" fill="#fff" />
    <path d="m50 26-10-10M64 20V6M78 26l10-10M46 40H32" className="uproar-stroke-accent" strokeWidth={4.5} />
  </Art>
)

const CrowdArt = (
  <Art>
    <path d="M12 140q36-34 72 0M116 140q36-34 72 0" fill="#fff" />
    <circle cx="48" cy="84" r="28" fill="#fff" />
    <circle cx="152" cy="84" r="28" fill="#fff" />
    <circle cx="40" cy="80" r="7" fill="#fff" />
    <circle cx="58" cy="80" r="7" fill="#fff" />
    <circle cx="38" cy="77" r="3" className="fill-current" stroke="none" />
    <circle cx="56" cy="77" r="3" className="fill-current" stroke="none" />
    <path d="M42 98q6 4 12 0" />
    <circle cx="144" cy="80" r="7" fill="#fff" />
    <circle cx="162" cy="80" r="7" fill="#fff" />
    <circle cx="142" cy="77" r="3" className="fill-current" stroke="none" />
    <circle cx="160" cy="77" r="3" className="fill-current" stroke="none" />
    <path d="M146 98q6 4 12 0" />
    <path d="M60 140q40-40 80 0" className="fill-current" />
    <circle cx="100" cy="72" r="34" className="uproar-fill-accent" />
    <circle cx="88" cy="66" r="10" fill="#fff" />
    <circle cx="112" cy="66" r="10" fill="#fff" />
    <circle cx="86" cy="62" r="4.5" className="fill-current" stroke="none" />
    <circle cx="110" cy="62" r="4.5" className="fill-current" stroke="none" />
    <ellipse cx="100" cy="90" rx="6" ry="7" className="fill-current" />
    <path d="M92 18v14M108 16v14" className="uproar-stroke-accent" strokeWidth={5} />
  </Art>
)

const RocketArt = (
  <Art>
    <circle cx="40" cy="120" r="14" fill="#fff" />
    <circle cx="62" cy="126" r="10" fill="#fff" />
    <circle cx="26" cy="102" r="9" fill="#fff" />
    <g transform="rotate(38 104 70)">
      <path d="M90 104q14 36 14 36t14-36Z" className="uproar-fill-accent" />
      <path d="M84 84 64 108l22-2ZM124 84l20 24-22-2Z" className="uproar-fill-accent" />
      <path d="M104 8c24 18 30 56 22 96H82c-8-40-2-78 22-96Z" fill="#fff" />
      <path d="M86 30h36" className="stroke-current" strokeWidth={5} />
      <circle cx="104" cy="58" r="13" className="fill-current" />
      <circle cx="104" cy="58" r="6" fill="#fff" stroke="none" />
    </g>
    <path d="M170 18l8-8M176 36h12" strokeWidth={3} />
  </Art>
)

const PhoneArt = (
  <Art>
    <path d="M30 34v-16M30 60v16M22 26l8-8 8 8M22 68l8 8 8-8" strokeWidth={3.5} />
    <rect x="56" y="6" width="78" height="130" rx="14" className="fill-current" />
    <rect x="64" y="20" width="62" height="100" rx="4" fill="#fff" stroke="none" />
    <rect x="70" y="28" width="50" height="42" rx="3" className="uproar-fill-accent" />
    <circle cx="80" cy="38" r="4" fill="#fff" stroke="none" />
    <path d="m72 66 16-16 10 10 8-8 12 14" stroke="#fff" strokeWidth={3} />
    <path d="M70 80h36M70 92h26M70 104h32" strokeWidth={3} />
    <path d="M184 22l6-6M190 40h8M170 14l2-8" strokeWidth={3} />
  </Art>
)

const IdeaBoardArt = (
  <Art>
    <g transform="rotate(-5 84 72)">
      <rect x="18" y="18" width="132" height="100" rx="6" fill="#fff" />
      <rect x="32" y="32" width="58" height="10" rx="2" className="fill-current" />
      <rect x="32" y="52" width="42" height="40" rx="3" className="uproar-fill-accent" />
      <path d="M86 56h48M86 70h38M86 84h44" strokeWidth={3.5} />
      <path d="M34 106q16-10 32 0t32 0" className="uproar-stroke-accent" strokeWidth={4.5} />
    </g>
    <g transform="rotate(32 166 74)">
      <rect x="156" y="22" width="22" height="70" rx="5" className="fill-current" />
      <rect x="156" y="22" width="22" height="20" rx="5" className="uproar-fill-accent" />
      <path d="m159 92 8 18 8-18Z" fill="#fff" />
    </g>
  </Art>
)

const GrowthArt = (
  <Art>
    <rect x="28" y="98" width="26" height="34" rx="3" fill="#fff" />
    <rect x="64" y="80" width="26" height="52" rx="3" fill="#fff" />
    <rect x="100" y="58" width="26" height="74" rx="3" className="fill-current" />
    <rect x="136" y="36" width="26" height="96" rx="3" className="uproar-fill-accent" />
    <path d="M16 132h172" />
    <path d="M22 84 56 58l22 12 66-52" strokeWidth={12} />
    <path d="M22 84 56 58l22 12 66-52" className="uproar-stroke-accent" strokeWidth={5} />
    <path d="m132 12 26-6-6 26Z" className="uproar-fill-accent" />
  </Art>
)

const TargetArt = (
  <Art>
    <circle cx="86" cy="78" r="56" fill="#fff" />
    <circle cx="86" cy="78" r="40" className="uproar-fill-accent" />
    <circle cx="86" cy="78" r="24" fill="#fff" />
    <circle cx="86" cy="78" r="9" className="fill-current" />
    <path d="M88 76 172 16" strokeWidth={6} />
    <path d="m160 12 16-8-4 18M150 18l14-2 2 14" className="uproar-fill-accent" strokeWidth={3} />
  </Art>
)

export const HACKVOLT_STICKERS: Record<string, UproarSticker> = {
  H: { art: LaptopArt, caption: "Hack all night.", captionStyle: "ink" },
  O: { art: CursorArt, caption: "Open source.", captionStyle: "accent" },
  U: { art: CrowdArt, caption: "Unite your team.", captionStyle: "plain" },
  R: { art: RocketArt, caption: "Rapid prototypes.", captionStyle: "ink" },
  S: { art: PhoneArt, caption: "Ship the demo.", captionStyle: "accent" },
  F: { art: CoffeeArt, caption: "Fuel up.", captionStyle: "ink" },
  L: { art: BoltArt, caption: "Live wire.", captionStyle: "accent" },
  C: { art: IdeaBoardArt, caption: "Code the idea.", captionStyle: "plain" },
  A: { art: TrophyArt, caption: "Awards await.", captionStyle: "ink" },
  G: { art: GrowthArt, caption: "Go big.", captionStyle: "accent" },
  E: { art: TargetArt, caption: "Execute.", captionStyle: "plain" },
}
