"use client";

import { useSyncExternalStore } from "react";

/*
 * Measures this page, in this browser, this session, via native
 * PerformanceObserver. No library. One set of observers feeds every widget
 * on the page, so the number under the hero and the one in the footer are
 * always the same number.
 *
 * Deliberately NOT labelled as our field data: real Core Web Vitals are the
 * 75th percentile of real users over 28 days, and one session is not that.
 */

export interface Vitals {
  LCP?: number;
  INP?: number;
  CLS: number;
  /** Compressed bytes of everything loaded so far, cached or not. */
  bytes?: number;
}

interface LayoutShift extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
}

// CLS starts at 0, not undefined: the layout-shift observer never fires when
// nothing shifts, and a perfect score must not render as "unmeasured".
const INITIAL: Vitals = { CLS: 0 };

let vitals = INITIAL;
let started = false;
const listeners = new Set<() => void>();

function set(patch: Partial<Vitals>) {
  vitals = { ...vitals, ...patch };
  listeners.forEach((l) => l());
}

function observe(
  type: string,
  cb: (entries: PerformanceEntryList) => void,
  opts: PerformanceObserverInit = {},
) {
  try {
    new PerformanceObserver((list) => cb(list.getEntries())).observe({
      type,
      buffered: true,
      ...opts,
    });
  } catch {
    // Unsupported entry type in this browser: that metric stays unmeasured.
  }
}

/** Runs once and lives as long as the page does. */
function start() {
  if (started) return;
  started = true;

  // LCP: last reported entry wins.
  observe("largest-contentful-paint", (entries) => {
    const last = entries[entries.length - 1];
    if (last) set({ LCP: last.startTime });
  });

  // CLS: sum of shifts not caused by user input.
  let cls = 0;
  observe("layout-shift", (entries) => {
    for (const e of entries as LayoutShift[]) if (!e.hadRecentInput) cls += e.value;
    set({ CLS: cls });
  });

  // INP approximated by worst interaction latency this session.
  let worst = 0;
  observe(
    "event",
    (entries) => {
      const max = Math.max(...entries.map((e) => e.duration));
      if (max > worst) {
        worst = max;
        set({ INP: worst });
      }
    },
    { durationThreshold: 16 } as PerformanceObserverInit,
  );

  // Weight: encoded size, so a cached repeat visit doesn't flatter us with 0.
  let bytes = 0;
  const add = (entries: PerformanceEntryList) => {
    for (const e of entries as PerformanceResourceTiming[]) bytes += e.encodedBodySize;
    set({ bytes });
  };
  observe("navigation", add);
  observe("resource", add);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

export const useVitals = () =>
  useSyncExternalStore(
    subscribe,
    () => vitals,
    () => INITIAL,
  );
