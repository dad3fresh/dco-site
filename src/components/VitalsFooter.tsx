"use client";

import { useVitals } from "@/lib/vitals";

/**
 * Graded against OUR budget, not Google's floor.
 *
 * "met"    — inside the budget printed next to it
 * "missed" — passes Google, misses the number we publish. We say so.
 * "poor"   — fails Google outright.
 *
 * Grading against Google's looser threshold would paint a number "good" while
 * it visibly exceeds the budget beside it. If we publish a standard, the page
 * has to be willing to fail it in public — that's what makes it a claim.
 */
type Rating = "met" | "missed" | "poor";

const THRESHOLDS = {
  LCP: { google: 2500, budget: 1800 },
  INP: { google: 200, budget: 130 },
  CLS: { google: 0.1, budget: 0.05 },
} as const;

type MetricName = keyof typeof THRESHOLDS;

function rate(name: MetricName, value: number): Rating {
  const t = THRESHOLDS[name];
  if (value <= t.budget) return "met";
  if (value <= t.google) return "missed";
  return "poor";
}

const fmt = (name: MetricName, v: number) =>
  name === "CLS" ? v.toFixed(3) : `${Math.round(v)}ms`;

/** Fill, not text colour — a metric that met budget gets a block. */
const RATING_FILL: Record<Rating, string> = {
  met: "bg-acid text-[var(--on-acid)]",
  missed: "bg-panel text-ink",
  poor: "bg-ink text-ground",
};

/** Live grades. `note` adds the small print about what these numbers are. */
export default function VitalsFooter({ note = true }: { note?: boolean }) {
  const metrics = useVitals();

  return (
    <div className="flex flex-wrap gap-x-8 gap-y-3">
      {(Object.keys(THRESHOLDS) as MetricName[]).map((name) => {
        const value = metrics[name];
        const t = THRESHOLDS[name];
        const rating = value === undefined ? null : rate(name, value);

        return (
          <div
            key={name}
            className={`brut-sm min-w-[8.5rem] p-3 ${
              rating ? RATING_FILL[rating] : "bg-panel text-mute"
            }`}
          >
            <span className="text-sm font-semibold">
              {name}
            </span>
            <span className="mt-0.5 block font-mono text-2xl tabular-nums tracking-[-0.03em]">
              {value === undefined ? "—" : fmt(name, value)}
            </span>
            <span className="text-sm">
              budget {name === "CLS" ? t.budget : `${t.budget}ms`}
              {rating === "missed" && ", missed"}
              {rating === "poor" && ", failed"}
            </span>
          </div>
        );
      })}

      {note && (
      <p className="max-w-[44ch] text-sm leading-relaxed text-faint">
        Measured in your browser, this session. Not our field data: real Core Web Vitals are
        the 75th percentile of real users over 28 days. INP here is the worst interaction
        you&rsquo;ve triggered so far, so click around the packages.
      </p>
      )}
    </div>
  );
}
