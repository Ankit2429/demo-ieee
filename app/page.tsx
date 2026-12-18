import { ChargeMeter } from "@/components/hackvolt/fx"
import HeroScrollAnimation from "@/components/ui/hero-scroll-animation"
import HomeHero from "@/components/hackvolt/home-hero"
import HomeSections, { AboutPanel } from "@/components/hackvolt/home-sections"

export default function Home() {
  return (
    <main className="w-full">
      {/* the hero pins, shrinks and tilts back while the About panel rides up over it */}
      <HeroScrollAnimation hero={<HomeHero />}>
        <AboutPanel />
      </HeroScrollAnimation>
      <HomeSections />
      <ChargeMeter />
    </main>
  )
}
