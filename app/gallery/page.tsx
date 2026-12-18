import type { Metadata } from "next"
import ClothWorksGallery from "@/components/ui/cloth-works-gallery"
import { GALLERY, NAV } from "@/lib/event"

export const metadata: Metadata = {
  title: "Gallery · HackVolt",
  description: "Photos and videos from HackVolt.",
}

export default function GalleryPage() {
  return (
    <main className="w-full">
      <ClothWorksGallery
        theme="dark"
        height="100svh"
        works={GALLERY}
        drift={70}
        links={NAV.filter((l) => ["Home", "Gallery"].includes(l.label)).map((l) => ({ ...l, active: l.href === "/gallery" }))}
        cta={{ label: "Register", href: "/register" }}
      />
    </main>
  )
}
