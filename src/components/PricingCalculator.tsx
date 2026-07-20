"use client";

import { useMemo, useState } from "react";
import {
  ADDONS,
  COMPLEXITY,
  PACKAGES,
  TIMELINE,
  type PackageId,
  addOnPrice,
  money,
  quote,
} from "@/lib/pricing";

const segBtn = (active: boolean) =>
  [
    "flex-1 border-r-[3px] border-ink px-2 py-2.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.08em]",
    "last:border-r-0 cursor-pointer transition-colors",
    active
      ? "bg-blue text-[var(--on-blue)]"
      : "bg-panel text-mute hover:bg-flame hover:text-[var(--on-flame)]",
  ].join(" ");

function Seg<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const id = `seg-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div className="flex flex-col gap-2">
      <span
        id={id}
        className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint"
      >
        {label}
      </span>
      <div role="group" aria-labelledby={id} className="flex border-[3px] border-ink">
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={segBtn(value === o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function PricingCalculator() {
  const [pkg, setPkg] = useState<PackageId>("A");
  const [complexity, setComplexity] = useState<number>(1);
  const [timeline, setTimeline] = useState<number>(1);
  const [scale, setScale] = useState<number>(PACKAGES.A.included);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const p = PACKAGES[pkg];
  const q = useMemo(
    () => quote(pkg, complexity, scale, selected, timeline),
    [pkg, complexity, scale, selected, timeline],
  );

  function choosePkg(next: PackageId) {
    setPkg(next);
    // Scale is package-relative; carrying 250 SKUs onto "sections" is nonsense.
    setScale(PACKAGES[next].included);
  }

  function toggleAddOn(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const step = pkg === "B" ? (scale < 50 ? 10 : 25) : 1;
  const over = scale > p.included ? ` (+${scale - p.included})` : "";

  const rows: [string, string, boolean][] = [
    [`Base — ${p.name}`, money(q.base), false],
    [`Complexity ×${complexity.toFixed(2)}`, money(q.craft), true],
    [`Scale — ${scale} ${p.unit}${over}`, q.scale ? `+${money(q.scale)}` : "—", false],
    [`Add-ons (${selected.size})`, q.addOns ? `+${money(q.addOns)}` : "—", false],
    ["Subtotal", money(q.subtotal), false],
    [`Timeline ×${timeline.toFixed(2)}`, money(q.total), true],
  ];

  return (
    <div className="grid border-[3px] border-ink md:grid-cols-[1.35fr_1fr]">
      {/* Inputs */}
      <div className="flex flex-col gap-5 border-b-[3px] border-ink bg-panel p-5 md:border-r-[3px] md:border-b-0">
        <Seg
          label="Package"
          value={pkg}
          onChange={choosePkg}
          options={[
            { value: "A" as const, label: "A · Funnel" },
            { value: "B" as const, label: "B · Commerce" },
            { value: "C" as const, label: "C · Business" },
          ]}
        />

        <Seg
          label="Complexity"
          value={complexity}
          onChange={setComplexity}
          options={COMPLEXITY.map((c) => ({
            value: c.value,
            label: `${c.value.toFixed(2)} ${c.label}`,
          }))}
        />

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint">
            Scale — {p.unit}
          </span>
          <div className="flex items-center border-[3px] border-ink bg-panel">
            <button
              type="button"
              aria-label={`Fewer ${p.unit}`}
              onClick={() => setScale((s) => Math.max(1, s - step))}
              className="cursor-pointer px-4 py-2 font-mono text-mute transition-colors hover:bg-flame hover:text-[var(--on-flame)]"
            >
              −
            </button>
            <output className="flex-1 border-x-[3px] border-ink py-2 text-center font-mono text-[0.82rem] tabular-nums">
              {scale} {p.unit}
              {over}
            </output>
            <button
              type="button"
              aria-label={`More ${p.unit}`}
              onClick={() => setScale((s) => Math.min(p.max, s + step))}
              className="cursor-pointer px-4 py-2 font-mono text-mute transition-colors hover:bg-flame hover:text-[var(--on-flame)]"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint">
            Add-ons
          </span>
          <div className="flex flex-col border-[3px] border-ink bg-panel">
            {!p.allowsAddOns && (
              <p className="border-b-[3px] border-ink bg-sunken px-3 py-2 font-mono text-[0.68rem] leading-relaxed text-mute">
                Package {pkg} is fixed scope — no add-ons. At this price an add-on would
                cost more than the build.
              </p>
            )}
            {ADDONS.map((a) => {
              const available = p.allowsAddOns && a.packages.includes(pkg);
              return (
                <label
                  key={a.id}
                  title={available ? a.note : `Not offered on Package ${pkg}`}
                  className={[
                    "flex items-center gap-3 border-b-[3px] border-ink px-3 py-2 text-[0.82rem] last:border-b-0",
                    available
                      ? "cursor-pointer text-mute transition-colors hover:bg-flame hover:text-[var(--on-flame)]"
                      : "cursor-not-allowed opacity-35",
                  ].join(" ")}
                >
                  <input
                    type="checkbox"
                    disabled={!available}
                    checked={available && selected.has(a.id)}
                    onChange={() => toggleAddOn(a.id)}
                    className="size-3.5 shrink-0 accent-[var(--blue)]"
                  />
                  <span>{a.name}</span>
                  <span className="ml-auto font-mono text-[0.76rem] tabular-nums text-ink">
                    {available ? money(addOnPrice(a, pkg)) : "—"}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <Seg
          label="Timeline"
          value={timeline}
          onChange={setTimeline}
          options={TIMELINE.map((t) => ({
            value: t.value,
            label: `${t.value.toFixed(2)} ${t.label}`,
          }))}
        />
      </div>

      {/* Readout */}
      <div className="flex flex-col bg-sunken p-5">
        <div className="flex flex-col">
          {/* Hairlines between rows, not 3px: six stacked heavy rules turn a
              readout into a fence. Structural borders stay heavy; rows inside a
              panel are a list, not structure. */}
          {rows.map(([label, value, isMult]) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-b border-ink/25 py-1.5 font-mono text-[0.72rem] text-mute last:border-b-0"
            >
              <span>{label}</span>
              <span
                className={`font-semibold tabular-nums whitespace-nowrap ${isMult ? "text-blue" : "text-ink"}`}
              >
                {value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-6">
          {/* The total is the loudest thing in the component, on purpose. */}
          <div className="brut-sm bg-blue p-4 text-[var(--on-blue)]">
            <div className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.16em] opacity-80">
              Project total
            </div>
            <div className="mt-1 font-display text-[clamp(2.2rem,6vw,3.4rem)] font-black leading-none tracking-[-0.05em] tabular-nums">
              {money(q.total)}
            </div>
          </div>

          <div className="mt-4 border-t-[3px] border-ink pt-3 font-mono text-[0.64rem] leading-relaxed text-faint">
            <div>Discovery deposit {money(q.deposit)} · credited against first invoice</div>
            <div>
              {money(q.schedule.signing)} signing · {money(q.schedule.midpoint)} midpoint ·{" "}
              {money(q.schedule.launch)} launch
            </div>
            <div>
              Retainer {money(p.retainer)}/mo · {p.weeks} · ~{q.hours}h
            </div>
          </div>

          {q.overCeiling && (
            <p
              role="status"
              className="brut-sm mt-4 bg-flame px-3 py-2.5 font-mono text-[0.64rem] font-semibold leading-relaxed text-[var(--on-flame)]"
            >
              {`↑ Over the ${money(p.ceiling)} ceiling for this package. At this scope we’d quote ${p.escalation}.`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
