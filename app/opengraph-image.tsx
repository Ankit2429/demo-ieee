import { ImageResponse } from "next/og"
import { EVENT } from "@/lib/event"

// The preview card shown when the link is shared on WhatsApp, Instagram DMs, LinkedIn, X and so on
export const alt = `${EVENT.name}: ${EVENT.tagline} A 24-hour hackathon by ${EVENT.organiser}.`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0a0a0a", color: "#f3f3f3" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#9c9c9c" }}>
          <div style={{ width: 40, height: 4, background: "#fb0000" }} />
          {EVENT.organiser} presents
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 190, fontWeight: 900, lineHeight: 0.9, letterSpacing: -6 }}>{EVENT.name}</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 64, fontWeight: 800, textTransform: "uppercase" }}>
            <span>24 hours.&nbsp;</span>
            <span style={{ background: "#fb0000", color: "#ffffff", padding: "0 14px" }}>Full charge.</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9c9c9c" }}>A 24-hour hackathon · Register at the link</div>
      </div>
    ),
    size,
  )
}
