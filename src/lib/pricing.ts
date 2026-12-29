/**
 * DCO web development packages — flat price, fixed scope.
 *
 * Every price and feature on the site is read from here. Change a package
 * once and the cards and the comparison table both follow.
 *
 * `features` is the card list; `compare` is the matrix row value per package
 * (true = included, false = not, string = included with a qualifier).
 */

export type PackageId = "starter" | "growth" | "premium";

export interface Package {
  id: PackageId;
  name: string;
  price: number;
  tagline: string;
  pages: string;
  delivery: string;
  features: string[];
  /** The middle tier is the one we steer people to. */
  featured?: boolean;
}

export const PACKAGES: Record<PackageId, Package> = {
  starter: {
    id: "starter",
    name: "Starter Launch",
    price: 499,
    tagline: "Perfect for small businesses & personal brands",
    pages: "Up to 5 pages",
    delivery: "1–3 days",
    features: [
      "Up to 5 page website",
      "Mobile responsive design",
      "Basic online reputation setup",
      "Contact form integration",
      "Social media links",
      "1–3 day delivery",
    ],
  },
  growth: {
    id: "growth",
    name: "Business Growth",
    price: 999,
    tagline: "Best for growing companies & service businesses",
    pages: "Up to 7 pages",
    delivery: "3–5 days",
    featured: true,
    features: [
      "Up to 7 page website",
      "Free domain",
      "Custom UI/UX design",
      "Complete online reputation setup",
      "Speed optimization",
      "Lead capture forms",
      "WhatsApp / chat integration",
      "Google Maps setup",
      "3–5 day delivery",
    ],
  },
  premium: {
    id: "premium",
    name: "Premium Conversion",
    price: 1899,
    tagline: "For brands that want maximum leads & sales",
    pages: "Up to 15 pages",
    delivery: "5–7 days",
    features: [
      "Up to 15 page website",
      "Free domain",
      "Advanced online reputation setup",
      "Premium custom design",
      "Conversion-focused landing pages",
      "Booking / appointment system",
      "CRM / email integration",
      "Speed + security optimization",
      "Priority support",
      "5–7 day delivery",
    ],
  },
};

export const PACKAGE_ORDER: PackageId[] = ["starter", "growth", "premium"];

type Cell = boolean | string;

/** Side-by-side matrix. Columns follow PACKAGE_ORDER. */
export const COMPARE: { feature: string; values: [Cell, Cell, Cell] }[] = [
  { feature: "Pages", values: ["Up to 5", "Up to 7", "Up to 15"] },
  { feature: "Mobile responsive", values: [true, true, true] },
  { feature: "Contact form", values: [true, true, true] },
  { feature: "Social media links", values: [true, true, true] },
  { feature: "Free domain", values: [false, true, true] },
  { feature: "Design", values: ["Standard", "Custom UI/UX", "Premium custom"] },
  { feature: "Online reputation setup", values: ["Basic", "Complete", "Advanced"] },
  { feature: "Speed optimization", values: [false, true, "+ Security"] },
  { feature: "Lead capture forms", values: [false, true, true] },
  { feature: "WhatsApp / chat", values: [false, true, true] },
  { feature: "Google Maps setup", values: [false, true, true] },
  { feature: "Conversion landing pages", values: [false, false, true] },
  { feature: "Booking / appointments", values: [false, false, true] },
  { feature: "CRM / email integration", values: [false, false, true] },
  { feature: "Priority support", values: [false, false, true] },
  { feature: "Delivery", values: ["1–3 days", "3–5 days", "5–7 days"] },
];

export const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/* ── Care plans ───────────────────────────────────────────────────────────
 * Monthly and optional: the packages stand on their own without one.
 */

export interface CarePlan {
  id: string;
  name: string;
  price: number;
  pitch: string;
  features: string[];
}

export const CARE_PLANS: CarePlan[] = [
  {
    id: "care",
    name: "Care",
    price: 49,
    pitch: "Keeps the site online and current.",
    features: ["Hosting", "Software updates", "1 small edit a month"],
  },
  {
    id: "care-plus",
    name: "Care Plus",
    price: 99,
    pitch: "For sites that change often.",
    features: ["Hosting", "Software updates", "Up to 4 small edits a month"],
  },
];

/* ── Spec sheets ──────────────────────────────────────────────────────────
 * One per package. Rendered at /specs/<id> and printed to
 * public/specs/<file>.pdf by `npm run specs` — rerun that after editing.
 */

export interface SpecSheet {
  file: string;
  bestFor: string;
  youProvide: string[];
  process: [string, string][];
  next: string;
}

export const SPECS: Record<PackageId, SpecSheet> = {
  starter: {
    file: "dco-starter-launch.pdf",
    bestFor:
      "You need a clean, credible home on the web, fast: a place to send people that says who you are, what you do and how to reach you.",
    youProvide: [
      "Your logo (or just your business name. We'll set it in type)",
      "Text for each page, or bullet notes we can shape",
      "3–10 photos of your work, team or space",
      "The email address the contact form should deliver to",
      "Links to your social profiles",
    ],
    process: [
      ["Kickoff", "Short intake form. You send the content above."],
      ["Build", "We design and build your pages, up to 5."],
      ["Review", "You review a live preview link and send changes."],
      ["Launch", "We connect it and take it live."],
    ],
    next: "Need lead capture, a free domain or more pages? That's Business Growth.",
  },
  growth: {
    file: "dco-business-growth.pdf",
    bestFor:
      "You're past the business card stage. The site has to bring in inquiries: clear services, easy ways to get in touch, and found on Google Maps.",
    youProvide: [
      "Your logo and any brand colors you already use",
      "Your list of services, with a line or two on each",
      "Text for up to 7 pages, or notes we can shape",
      "Photos of your work, team or space",
      "Business address and hours (for Google Maps)",
      "WhatsApp number or chat account to connect",
      "The domain name you'd like (we'll check it's free)",
    ],
    process: [
      ["Kickoff", "Intake call or form. You send the content above."],
      ["Design", "Custom layout for your pages, shown as a live preview."],
      ["Build", "Forms, chat, Maps and speed optimization wired in."],
      ["Launch", "Domain connected, site live, reputation profiles set up."],
    ],
    next: "Want bookings, CRM integration or more pages? That's Premium Conversion.",
  },
  premium: {
    file: "dco-premium-conversion.pdf",
    bestFor:
      "The site is a sales channel. Every page is built to turn a visitor into a lead, a booking or a sale, and to hand that lead straight to your CRM.",
    youProvide: [
      "Your logo, brand colors and fonts if you have them",
      "Text for up to 15 pages, or notes we can shape",
      "The offers each landing page should sell",
      "Services, durations and availability for bookings",
      "Access to your CRM or email platform (e.g. HubSpot, Mailchimp)",
      "Business address, hours and photos",
      "The domain name you'd like (we'll check it's free)",
    ],
    process: [
      ["Kickoff", "Strategy call: offers, audience, what a lead is worth."],
      ["Design", "Premium custom design and conversion-focused landing pages."],
      ["Build", "Booking, CRM/email, speed and security wired in and tested."],
      ["Launch", "Live, with priority support from day one."],
    ],
    next: "More than 15 pages or something custom? We'll scope it with you on a call.",
  },
};

/* ── Zoom calls ───────────────────────────────────────────────────────────
 * The intro call is free so it never blocks a sale. The strategy session is
 * paid so it filters for serious buyers, and credited so a buyer pays nothing
 * extra for it.
 */

export type CallId = "none" | "intro" | "strategy";

export const CALLS: Record<Exclude<CallId, "none">, {
  name: string;
  minutes: number;
  price: number;
  pitch: string;
}> = {
  intro: {
    name: "Intro call",
    minutes: 15,
    price: 0,
    pitch: "Quick questions, which package fits, timing. No prep needed.",
  },
  strategy: {
    name: "Strategy session",
    minutes: 45,
    price: 75,
    pitch:
      "We walk through your business, map your pages and leave you with a written plan. Credited in full toward any package booked within 30 days.",
  },
};

/** Optional scheduling link (Cal.com / Calendly). Empty = we reply to schedule. */
export const BOOKING_URL = "";

export const CONTACT_EMAIL = "hello@douglas-code.com";
