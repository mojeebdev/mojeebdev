/** Identity, contact and navigation. Every value here is verified in docs/rebirth-audit.md §3. */
export const person = {
  name: "Mojeeb Titilayo",
  givenName: "Mojeeb",
  familyName: "Titilayo",
  role: "Product Engineer + Strategist",
  studioLine: "Founder of BlindspotLab. Creator of Arcapush.",
  headline: { lead: "I think in", accent: "products.", tail: "I build the systems behind them." },
  location: "Lagos, Nigeria",
  /** As stated on the live mojeeb.xyz hero (18 Oct 2026). Set to null to hide. */
  availability: "Available for selected work" as string | null,
  summary:
    "Product engineer and strategist. Founder of BlindspotLab and creator of Arcapush, the discovery and distribution registry for products, AI agents and hackathon builds, and Ìhìn, an AI-native creator distribution platform. Also behind the open-source developer tools StackBrief, StyleGraft and the Arcapush CLI.",
};

/**
 * Portrait. The current source image is public/portrait/mojeeb-titilayo.JPG.
 * After changing the portrait, run `npm run og:assets` to refresh the embedded social-preview avatar.
 */
const USE_OFFICIAL_PORTRAIT = true;

const official = {
  src: "/portrait/mojeeb-titilayo.JPG",
  width: 1122,
  height: 1402,
  /** circular crop: centre on face, keep the cream cap inside the circle */
  circle: { focal: "50% 30%", zoom: 1.75 },
  /** full composition (crossed arms) for /about */
  full: { focal: "50% 40%" },
  alt: "Mojeeb Titilayo",
};

const interim = {
  src: "/portrait/mojeeb-portrait.png",
  width: 460,
  height: 460,
  circle: { focal: "50% 38%", zoom: 1.12 },
  full: { focal: "50% 40%" },
  alt: "Mojeeb Titilayo, smiling, photographed against a plain grey background",
};

export const portrait = USE_OFFICIAL_PORTRAIT ? official : interim;

export const studio = {
  name: "BlindspotLab",
  legalName: "BlindspotLab Limited",
  url: "https://blindspotlab.xyz",
  registration: "RC 9855946",
  incorporated: "2026-09-14",
  incorporatedLabel: "14 September 2026",
  country: "Nigeria",
};

export const contact = {
  personalEmail: "hello@mojeeb.xyz",
  workEmail: "mojeeb@blindspotlab.xyz",
  github: "https://github.com/mojeebdev",
  githubHandle: "mojeebdev",
  x: "https://x.com/mojeebdev",
  xHandle: "@mojeebdev",
  linkedin: "https://www.linkedin.com/in/mojeebtitilayo",
  studio: "https://blindspotlab.xyz",
};

/** Hero attribution: founder/creator line, then the published developer tools (linked to npm). */
export const founderOf = { name: "BlindspotLab", href: "https://blindspotlab.xyz" } as const;
export const creatorOfProduct = { name: "Arcapush", href: "https://arcapush.com" } as const;
/** Newest studio product, named beside Arcapush in the hero. */
export const alsoFounded = { name: "Ìhìn", href: "https://ihin.si" } as const;
export const alsoBehind = [
  { name: "StackBrief", href: "https://www.npmjs.com/package/@blindspotlab/stackbrief" },
  { name: "StyleGraft", href: "https://www.npmjs.com/package/@blindspotlab/stylegraft" },
  { name: "the Arcapush CLI", href: "https://www.npmjs.com/package/@blindspotlab/arcapush" },
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/profile", label: "Profile" },
  { href: "/work", label: "Work" },
  { href: "/activity", label: "Activity" },
  { href: "/lab", label: "Lab" },
  { href: "/writing", label: "Writing" },
  { href: "/guestbook", label: "Guestbook" },
  { href: "/contact", label: "Contact" },
] as const;

export const secondaryNav = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "All projects" },
  { href: "/now", label: "Now" },
] as const;
