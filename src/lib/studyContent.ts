/**
 * Shared content for the design studies.
 *
 * Every study renders THIS content — same words, same data. If the copy varied
 * between them you'd be comparing writing, not design.
 */

export const STUDIES = [
  { slug: "editorial", name: "Editorial", note: "Type-led, high-contrast serif" },
  { slug: "nocturne", name: "Nocturne", note: "Inky ground, brass accent" },
  { slug: "brutalist", name: "Brutalist", note: "Blocks, hard shadows, saturated" },
] as const;

export const HERO = {
  headline: "Precision is the aesthetic.",
  sub: "We design at the edge of restraint — hairline rules, deliberate space, motion that answers rather than announces. The result feels inevitable and measures faster than anything else in your category.",
  cta: "Estimate a project",
  alt: "See the standard",
};

export const TIERS = [
  {
    id: "A",
    name: "Single Funnel",
    price: "$4,500",
    weeks: "2–3 weeks",
    focus: "One page, one decision. Every element earns its place or gets cut.",
  },
  {
    id: "B",
    name: "E-Commerce",
    price: "$26,000",
    weeks: "6–9 weeks",
    focus: "Frictionless browse-to-checkout. Speed is the feature.",
  },
  {
    id: "C",
    name: "Business Development",
    price: "$60,000",
    weeks: "12–16 weeks",
    focus: "The command center. Site, data, and the business stack as one system.",
  },
];

export const WORK_ITEM = {
  name: "Mile High Above Everybody",
  sector: "Denver streetwear",
  scope: "Storefront design & build",
  year: "2026",
  image: "/work/mile-high-above.webp",
  alt: "Mile High Above Everybody storefront showing the Sunday and Crush limited-drop tees.",
  summary:
    "A custom storefront for a Denver streetwear label — not a platform theme. Signature line stays constant while limited drops rotate through.",
};

export const BUDGETS = [
  { metric: "LCP", google: "2.5s", dco: "1.8s" },
  { metric: "INP", google: "200ms", dco: "130ms" },
  { metric: "CLS", google: "0.1", dco: "0.05" },
];
