/**
 * All HackVolt content in one place. Edit this file to change text, links and media.
 * Photos: put your own files in /public/media and use "/media/your-file.jpg", or keep any https image URL.
 * Videos: put .mp4 files in /public/media (same-origin files play on the 3D cloth without CORS problems).
 */

import type { ClothWork } from "@/components/ui/cloth-works-gallery"

export const EVENT = {
  name: "HackVolt",
  tagline: "24 hours. Full charge.",
  organiser: "BEC IEEE",
  /** Every registration is emailed here (sent by app/api/register/route.ts through Gmail). */
  registrationEmail: "greatmacro24@gmail.com",
  /**
   * Web3Forms access key: the easiest way to get registrations by email.
   * Get one free at https://web3forms.com (enter greatmacro24@gmail.com, the key arrives by email) and paste it here.
   * It is safe to be public. Leave it empty to send through Gmail instead (see .env.example).
   */
  web3formsKey: "eccec8f9-1079-4d82-b014-accea97b4914",
  year: 2027,
  // TODO: replace with the real date, venue and details
  description:
    "HackVolt is BEC IEEE's overnight hackathon. You get 24 hours, a table, power, and mentors walking the floor for when you get stuck. Software, hardware or a bit of both: build whatever you like, then show it to the judges when the clock runs out.",
  dateLabel: "Date to be announced", // e.g. "14–15 March 2027"
  venueLabel: "Venue to be announced", // e.g. "Main Auditorium, ABC College"
  /** Short line under the hero headline. */
  heroDescription: "BEC IEEE's overnight hackathon. Bring a team of up to four, pick a problem, have something working by morning.",
  instagram: "https://www.instagram.com/bec_ieee/",
  website: "https://becieee.org/",
}

/** BEC IEEE links, shown on the home page and in the footer. */
export const SOCIALS = [
  { key: "website", label: "Website", handle: "becieee.org", href: "https://becieee.org/" },
  { key: "instagram", label: "Instagram", handle: "@bec_ieee", href: "https://www.instagram.com/bec_ieee/" },
  { key: "x", label: "X", handle: "@ieee_bec", href: "https://x.com/ieee_bec" },
  { key: "linkedin", label: "LinkedIn", handle: "BEC IEEE", href: "https://www.linkedin.com/company/bec-ieee/posts/" },
] as const

/** Hero stats. TODO: confirm these numbers. */
export const STATS = [
  { value: "24", label: "Hours", sublabel: "nonstop" },
  { value: "1–4", label: "Per team", sublabel: "people" },
  { value: "1", label: "Night", sublabel: "to build it" },
]

/**
 * How the 24 hours run. Hours are counted from the start, so this stays right whatever the date.
 * TODO: add real clock times once the schedule is fixed.
 */
export const SCHEDULE = [
  { at: "Before", title: "Check-in", text: "Collect your badge, find your table, plug in." },
  { at: "Hour 0", title: "Clock starts", text: "Short opening talk, then the timer goes up on the big screen." },
  { at: "Hour 6", title: "Mentor round", text: "Mentors come to each table. Bring your questions and your bugs." },
  { at: "Hour 12", title: "Midnight", text: "Food, a quick check on every team, and a second wind." },
  { at: "Hour 24", title: "Code freeze", text: "Stop typing. Whatever runs now is what you demo." },
  { at: "After", title: "Demos and results", text: "Each team gets a few minutes in front of the judges, then winners are announced." },
]

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Schedule", href: "/#schedule" },
  { label: "Gallery", href: "/gallery" },
  { label: "Register", href: "/register" },
]

const u = (id: string, w = 900, h = 1000) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80&auto=format`
const full = (id: string) => `https://images.unsplash.com/photo-${id}?w=2000&q=85&auto=format`


/** Gallery items: photos and videos, in the order they hang on the line. TODO: swap in your event's media. */
export const GALLERY: ClothWork[] = [
  { src: u("1504384308090-c894fdcc538d"), full: full("1504384308090-c894fdcc538d"), title: "Heads down", description: "Hour one: laptops open, ideas flying.", tags: ["Hacking", "Day 1"] },
  { type: "video", src: "/media/clip-1.mp4", title: "In bloom", description: "Placeholder clip. Swap in your own footage.", tags: ["Video"] },
  { src: u("1522071820081-009f0129c71c"), full: full("1522071820081-009f0129c71c"), title: "Team up", description: "Four people, one idea, twenty-four hours.", tags: ["Teams"] },
  { src: u("1540575467063-178a50c2df87"), full: full("1540575467063-178a50c2df87"), title: "Kickoff", description: "The opening talk, right before the clock starts.", tags: ["Stage", "Opening"] },
  { src: u("1517694712202-14dd9538aa97"), full: full("1517694712202-14dd9538aa97"), title: "Ship it", description: "Commit, push, demo.", tags: ["Code"] },
  { type: "video", src: "/media/clip-2.mp4", title: "Night shift", description: "Placeholder clip. Swap in your own footage.", tags: ["Video"] },
  { src: u("1531482615713-2afd69097998"), full: full("1531482615713-2afd69097998"), title: "Whiteboard", description: "Where the best ideas start.", tags: ["Ideas"] },
  { src: u("1550751827-4bd374c3f58b"), full: full("1550751827-4bd374c3f58b"), title: "Live wire", description: "Hardware hacks and blinking LEDs.", tags: ["Hardware"] },
  { src: u("1519389950473-47ba0277781c"), full: full("1519389950473-47ba0277781c"), title: "Late night", description: "3 a.m. and still going.", tags: ["Night"] },
  { src: u("1523240795612-9a054b0db644"), full: full("1523240795612-9a054b0db644"), title: "Crew", description: "The people who make it happen.", tags: ["Community"] },
]
