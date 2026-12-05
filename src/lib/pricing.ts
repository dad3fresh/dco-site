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
    price: 249,
    tagline: "Perfect for small businesses & personal brands",
    pages: "1–3 pages",
    delivery: "3–5 days",
    features: [
      "1–3 page website (Home, About, Contact)",
      "Mobile responsive design",
      "Basic online reputation setup",
      "Contact form integration",
      "Social media links",
      "3–5 day delivery",
    ],
  },
  growth: {
    id: "growth",
    name: "Business Growth",
    price: 399,
    tagline: "Best for growing companies & service businesses",
    pages: "Up to 7 pages",
    delivery: "1–3 days",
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
      "1–3 day delivery",
    ],
  },
  premium: {
    id: "premium",
    name: "Premium Conversion",
    price: 749,
    tagline: "For brands that want maximum leads & sales",
    pages: "Up to 15 pages",
    delivery: "2–4 days",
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
      "2–4 day delivery",
    ],
  },
};

export const PACKAGE_ORDER: PackageId[] = ["starter", "growth", "premium"];

type Cell = boolean | string;

/** Side-by-side matrix. Columns follow PACKAGE_ORDER. */
export const COMPARE: { feature: string; values: [Cell, Cell, Cell] }[] = [
  { feature: "Pages", values: ["1–3", "Up to 7", "Up to 15"] },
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
  { feature: "Delivery", values: ["3–5 days", "1–3 days", "2–4 days"] },
];

export const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
