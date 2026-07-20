/**
 * DCO pricing model — barbell.
 *
 *   Total = ((P x C) + S + A) x R
 *
 * Package A is a deliberate loss-leader: priced to win work and build a
 * portfolio, not to carry the business. B and C carry the margin.
 *
 * ── The rule that keeps this model from breaking ──────────────────────────
 * Nothing here is an independent hand-set number except a tier's base price
 * and its hours. Scale rates and add-ons are expressed as a PERCENTAGE of the
 * tier they attach to, so changing a base price can never again leave an
 * add-on costing 11x the project. Add a floor in hours where a percentage
 * would price work below what it costs to do.
 */

export type PackageId = "A" | "B" | "C";

/** Blended internal rate. Every margin check derives from this. */
export const BLENDED_RATE = 110;

/** Below this, a tier isn't a discount — it's charity. Used for the margin flag. */
const MIN_VIABLE_HOURS = 2;

export interface Package {
  id: PackageId;
  name: string;
  /** Entry price: the floor of the advertised range. */
  base: number;
  /** Top of the advertised range. Quotes above this are mis-scoped. */
  ceiling: number;
  unit: string;
  included: number;
  /** Cost per unit over `included`. Null for B, which uses bands. */
  step: number | null;
  max: number;
  weeks: string;
  retainer: number;
  focus: string;
  escalation: string;
  /** Fixed-scope tiers take no add-ons. */
  allowsAddOns: boolean;
}

export const PACKAGES: Record<PackageId, Package> = {
  A: {
    id: "A",
    name: "Single Funnel",
    base: 499,
    ceiling: 1999,
    unit: "sections",
    included: 3,
    // Step is derived, not chosen: (ceiling - base) / (max - included).
    // 3 sections at $499 -> 12 sections at $1,984. Raising the base without
    // lowering this pushes the top of the range through the ceiling.
    step: 165,
    max: 12,
    weeks: "3–7 days",
    retainer: 95,
    focus: "One page, one decision. Fixed scope, fast turnaround.",
    escalation: "a custom quote — Package A is fixed-scope by design",
    // No add-ons: at a $299 entry every meaningful add-on costs more than the
    // product. Fixed scope is what makes the price and the timeline credible.
    allowsAddOns: false,
  },
  B: {
    id: "B",
    name: "E-Commerce",
    base: 4999,
    ceiling: 19999,
    unit: "SKUs",
    included: 50,
    // Banded, not linear — see scaleSurcharge. Bands are a share of base, so
    // they tracked this price change without being touched.
    step: null,
    max: 1200,
    weeks: "4–7 weeks",
    retainer: 600,
    focus: "Frictionless browse-to-checkout. Speed is the feature.",
    escalation: "a custom scope — past here, fixed price stops protecting you",
    allowsAddOns: true,
  },
  C: {
    id: "C",
    name: "Business Development",
    base: 19999,
    ceiling: 49999,
    unit: "templates",
    included: 12,
    // Derived like A's: (ceiling - base) / (max - included) = 30000 / 28.
    // At the old $1,200 this overshot its own ceiling at full scale ($58,600).
    step: 1070,
    max: 40,
    weeks: "8–14 weeks",
    retainer: 1800,
    focus: "The command center. Site, data, and the business stack as one system.",
    escalation: "a custom scope with phased milestones",
    allowsAddOns: true,
  },
};

export interface AddOn {
  id: string;
  name: string;
  /** Share of the tier's base price. */
  pct: number;
  /** Hours floor — stops a percentage pricing work below cost on a small tier. */
  minHours: number;
  packages: PackageId[];
  note: string;
}

export const ADDONS: AddOn[] = [
  {
    id: "seo",
    name: "Advanced SEO & conversion copy",
    pct: 0.3,
    minHours: 6,
    packages: ["B", "C"],
    note: "Keyword architecture, full copy, schema markup",
  },
  {
    id: "webgl",
    name: "3D / WebGL integration",
    pct: 0.45,
    minHours: 16,
    packages: ["B", "C"],
    note: "Model optimisation, lazy-load, no-WebGL fallback",
  },
  {
    id: "crm",
    name: "CRM & automation integration",
    pct: 0.25,
    minHours: 8,
    packages: ["B", "C"],
    note: "Per system, documented APIs only",
  },
  {
    id: "motion",
    name: "Motion design system",
    pct: 0.2,
    minHours: 6,
    packages: ["B", "C"],
    note: "Kinetic type, scroll choreography, reduced-motion parity",
  },
  {
    id: "analytics",
    name: "Analytics & experimentation",
    pct: 0.15,
    minHours: 5,
    packages: ["B", "C"],
    note: "Event schema, funnel dashboards, A/B harness",
  },
];

/** What an add-on costs on a given tier. Rounded to the nearest $25. */
export function addOnPrice(addon: AddOn, pkg: PackageId): number {
  const raw = Math.max(
    PACKAGES[pkg].base * addon.pct,
    addon.minHours * BLENDED_RATE,
  );
  return Math.round(raw / 25) * 25;
}

export const COMPLEXITY = [
  { value: 1, label: "Standard", note: "Brand system exists, one decision-maker, content ready" },
  { value: 1.35, label: "Elevated", note: "Brand needs extending, a few stakeholders, content needs shaping" },
  { value: 1.75, label: "Bespoke", note: "No brand system, approval by committee, or a novel interaction model" },
] as const;

export const TIMELINE = [
  { value: 1, label: "Standard", note: "Normal delivery schedule" },
  { value: 1.25, label: "Priority", note: "Jumps the queue" },
  { value: 1.5, label: "Rush", note: "Compressed — taxes every line item" },
] as const;

/** Scale surcharge (S). Banded for B, linear for A and C. */
export function scaleSurcharge(pkg: PackageId, scale: number): number {
  if (pkg === "B") {
    // Bands as a share of base, so they track if the base moves.
    const b = PACKAGES.B.base;
    if (scale <= 50) return 0;
    if (scale <= 250) return Math.round((b * 0.3) / 25) * 25;
    if (scale <= 1000) return Math.round((b * 0.75) / 25) * 25;
    return Math.round((b * 1.5) / 25) * 25;
  }
  const p = PACKAGES[pkg];
  return Math.max(0, scale - p.included) * (p.step ?? 0);
}

/** Add-on subtotal (A). Ignores add-ons not offered on this tier. */
export function addOnTotal(pkg: PackageId, selected: Set<string>): number {
  if (!PACKAGES[pkg].allowsAddOns) return 0;
  return ADDONS.reduce(
    (sum, a) =>
      sum + (selected.has(a.id) && a.packages.includes(pkg) ? addOnPrice(a, pkg) : 0),
    0,
  );
}

export interface Quote {
  base: number;
  craft: number;
  scale: number;
  addOns: number;
  subtotal: number;
  total: number;
  hours: number;
  deposit: number;
  schedule: { signing: number; midpoint: number; launch: number };
  overCeiling: boolean;
  escalation: string | null;
  /** True when the quote implies less work than it costs to show up. */
  thinMargin: boolean;
}

export function quote(
  pkg: PackageId,
  complexity: number,
  scale: number,
  selected: Set<string>,
  timeline: number,
): Quote {
  const p = PACKAGES[pkg];
  const craft = p.base * complexity;
  const S = scaleSurcharge(pkg, scale);
  const A = addOnTotal(pkg, selected);
  const subtotal = craft + S + A;
  const total = subtotal * timeline;
  const hours = total / BLENDED_RATE;

  return {
    base: p.base,
    craft,
    scale: S,
    addOns: A,
    subtotal,
    total,
    hours: Math.round(hours),
    deposit: total * 0.1,
    schedule: { signing: total * 0.4, midpoint: total * 0.3, launch: total * 0.3 },
    overCeiling: total > p.ceiling,
    escalation: total > p.ceiling ? p.escalation : null,
    thinMargin: hours < MIN_VIABLE_HOURS,
  };
}

export const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** Advertised range for a tier, e.g. "$299–$1,999". */
export const rangeLabel = (id: PackageId) =>
  `${money(PACKAGES[id].base)}–${money(PACKAGES[id].ceiling)}`;
