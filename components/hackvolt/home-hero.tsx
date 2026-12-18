"use client"

import { useState } from "react"
import { useReducedMotion } from "motion/react"
import UproarMarketingHero from "@/components/ui/uproar-marketing-hero"
import ChromeText from "@/components/ui/3d-chrome-text"
import { HACKVOLT_STICKERS } from "@/components/hackvolt/stickers"
import { EVENT, NAV, STATS } from "@/lib/event"

/** Red chrome to match the Uproar accent (#fb0000). */
const CHROME = {
  faceTopColor: "#ffffff",
  faceMidColor: "#ff4a4a",
  faceBottomColor: "#b80000",
  sideColor: "#2a0606",
  edgeColor: "#ffd6d6",
  reflectionColor: "#ff2a2a",
  glintColor: "#ffffff",
  shineColor: "#ffffff",
}

const FONT = { fontFamily: "Archivo", fontWeight: 900 }

export function HomeHero() {
  const reduce = useReducedMotion()
  const [introDone, setIntroDone] = useState(false)
  // The 3D name rises in only once the logo ident has flown into the navbar, so its entrance isn't hidden behind it
  const showName = introDone || Boolean(reduce)

  return (
    <UproarMarketingHero
      showIntro
      introPace={1.3}
      onIntroComplete={() => setIntroDone(true)}
      brand={{ name: EVENT.name, href: "/" }}
      navLinks={NAV.filter((l) => l.label !== "Home" && l.label !== "Register")}
      navAction={{ label: "Register now", href: "/register" }}
      eyebrow={`${EVENT.organiser} presents`}
      display={
        <div className="w-full max-w-[1280px]">
          {showName ? (
            <ChromeText text={EVENT.name} font={FONT} {...CHROME} depth={0.32} curve={0.8} tracking={0.05} lookAngle={6} />
          ) : (
            <div className="aspect-[5.6] w-full" aria-hidden="true" />
          )}
        </div>
      }
      headline={[
        ["24", "hours."],
        ["Full", "charge."],
      ]}
      description={EVENT.heroDescription}
      primaryAction={{ label: "Register now", href: "/register" }}
      secondaryAction={{ label: "See the gallery", href: "/gallery" }}
      stats={STATS}
      stickers={HACKVOLT_STICKERS}
      // the tagline steps back a little so the 3D name can be the biggest thing on screen
      headlineFit={{ max: 104 }}
    />
  )
}

export default HomeHero
