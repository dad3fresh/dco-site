"use client";

import { useVitals } from "@/lib/vitals";

/*
 * This page against the rest of the web. The outside numbers are the HTTP
 * Archive's 2025 Web Almanac (July 2025 data), linked in the caption; ours are
 * read live from the visitor's browser. Don't add a figure without a source.
 */
const GOOGLE_LCP = 2500;
const MEDIAN_KB = 2362;

const kb = (n: number) => `${Math.round(n).toLocaleString("en-US")} KB`;

function Bar({ share, ours }: { share: number; ours?: boolean }) {
  return (
    <dd className="speed-bar" aria-hidden="true">
      <span
        className={ours ? "is-ours" : undefined}
        style={{ transform: `scaleX(${Math.min(1, share)})` }}
      />
    </dd>
  );
}

export default function SpeedCompare() {
  const { LCP, bytes } = useVitals();
  const weight = bytes === undefined ? undefined : bytes / 1024;

  return (
    <figure className="speed">
      <dl className="speed-group">
        <div className="speed-row">
          <dt>Google&rsquo;s limit for a &ldquo;good&rdquo; load</dt>
          <dd>2.5s</dd>
          <Bar share={1} />
        </div>
        <div className="speed-row">
          <dt>This page, in your browser</dt>
          <dd>{LCP === undefined ? "—" : `${(LCP / 1000).toFixed(2)}s`}</dd>
          <Bar share={(LCP ?? 0) / GOOGLE_LCP} ours />
        </div>
      </dl>
      <dl className="speed-group">
        <div className="speed-row">
          <dt>Median mobile home page</dt>
          <dd>{kb(MEDIAN_KB)}</dd>
          <Bar share={1} />
        </div>
        <div className="speed-row">
          <dt>This page, loaded so far</dt>
          <dd>{weight === undefined ? "—" : kb(weight)}</dd>
          <Bar share={(weight ?? 0) / MEDIAN_KB} ours />
        </div>
      </dl>
      <figcaption>
        38% of mobile sites miss that 2.5s mark. Web figures:{" "}
        <a
          href="https://almanac.httparchive.org/en/2025/performance"
          target="_blank"
          rel="noreferrer noopener"
        >
          HTTP Archive, Web Almanac 2025
        </a>
        .
      </figcaption>
    </figure>
  );
}
