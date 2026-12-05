"use client";

import { useEffect, useState } from "react";

/*
 * Measures this page, in this browser, this session — via native
 * PerformanceObserver. No library.
 *
 * Deliberately NOT labelled as our field data: real Core Web Vitals are the
 * 75th percentile of real users over 28 days, and one session is not that.
 * Claiming otherwise would be the exact kind of unfalsifiable number the
 * headline above is arguing against. This is a live demo, and it says so.
 */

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
  poor: "bg-flame text-[var(--on-flame)]",
};

interface LayoutShift extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
}

export default function VitalsFooter() {
  // CLS starts at 0, not undefined: the layout-shift observer never fires when
  // nothing shifts, and a perfect score must not render as "unmeasured".
  const [metrics, setMetrics] = useState<Partial<Record<MetricName, number>>>({
    CLS: 0,
  });

  useEffect(() => {
    const observers: PerformanceObserver[] = [];

    const observe = (
      type: string,
      cb: (entries: PerformanceEntryList) => void,
      opts: PerformanceObserverInit = {},
    ) => {
      try {
        const po = new PerformanceObserver((list) => cb(list.getEntries()));
        po.observe({ type, buffered: true, ...opts });
        observers.push(po);
      } catch {
        // Unsupported entry type in this browser — that metric stays "—".
      }
    };

    // LCP: last reported entry wins.
    observe("largest-contentful-paint", (entries) => {
      const last = entries[entries.length - 1];
      if (last) setMetrics((m) => ({ ...m, LCP: last.startTime }));
    });

    // CLS: sum of shifts not caused by user input.
    let cls = 0;
    observe("layout-shift", (entries) => {
      for (const e of entries as LayoutShift[]) {
        if (!e.hadRecentInput) cls += e.value;
      }
      setMetrics((m) => ({ ...m, CLS: cls }));
    });

    // INP approximated by worst interaction latency this session.
    let worst = 0;
    observe(
      "event",
      (entries) => {
        for (const e of entries) {
          if (e.duration > worst) {
            worst = e.duration;
            setMetrics((m) => ({ ...m, INP: worst }));
          }
        }
      },
      { durationThreshold: 16 } as PerformanceObserverInit,
    );

    return () => observers.forEach((o) => o.disconnect());
  }, []);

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
            <span className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.14em] opacity-90">
              {name}
            </span>
            <span className="mt-0.5 block font-display text-2xl font-black tabular-nums tracking-[-0.03em]">
              {value === undefined ? "—" : fmt(name, value)}
            </span>
            <span className="font-mono text-[0.58rem] opacity-90">
              budget {name === "CLS" ? t.budget : `${t.budget}ms`}
              {rating === "missed" && " · missed"}
              {rating === "poor" && " · failed"}
            </span>
          </div>
        );
      })}

      <p className="max-w-[34ch] font-mono text-[0.58rem] leading-relaxed text-faint">
        Measured in your browser, this session. Not our field data — real Core Web Vitals are
        the 75th percentile of real users over 28 days. INP here is the worst interaction
        you&rsquo;ve triggered so far, so click around the packages.
      </p>
    </div>
  );
}
