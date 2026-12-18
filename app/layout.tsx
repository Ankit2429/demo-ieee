import type { Metadata, Viewport } from "next";
import "./globals.css";
import TargetCursor from "@/components/ui/target-cursor";

// Anything clickable gets the corner brackets; add className="cursor-target" to make other things snap too
const CURSOR_TARGETS = "a, button, select, summary, label:has(input[type=checkbox]), [role=button], [data-sticker], .cursor-target";

// The theme fonts from the Uproar hero: Archivo (width axis 62–125 for the condensed cut), JetBrains Mono, Permanent Marker.
// Loaded as a stylesheet (not next/font) because the components and the 3D text look the families up by their real names.
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=JetBrains+Mono:wght@500&family=Permanent+Marker&display=swap";

export const metadata: Metadata = {
  title: "HackVolt · 24 hours. Full charge.",
  description: "HackVolt is BEC IEEE's 24-hour hackathon. Bring a team of up to four and build something by morning.",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <TargetCursor targetSelector={CURSOR_TARGETS} cursorColorOnTarget="#fb0000" spinDuration={2} hideDefaultCursor parallaxOn />
      </body>
    </html>
  );
}
