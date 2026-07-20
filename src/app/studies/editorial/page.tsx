import Image from "next/image";
import localFont from "next/font/local";
import { BUDGETS, HERO, TIERS, WORK_ITEM } from "@/lib/studyContent";

/*
 * EDITORIAL — the type does the styling.
 *
 * A high-contrast variable serif carries all the personality, so the palette
 * can stay quiet. Plum on cool paper rather than terracotta on cream: the warm
 * cream + serif + terracotta combination has become the default "tasteful"
 * look, and defaults are what we're trying to get away from.
 */

const fraunces = localFont({
  src: "../../../fonts/Fraunces.woff2",
  variable: "--f-display",
  weight: "100 900",
  display: "swap",
});
const instrument = localFont({
  src: "../../../fonts/InstrumentSans.woff2",
  variable: "--f-body",
  weight: "400 700",
  display: "swap",
});

const P = {
  "--ground": "#EDEEF0",
  "--paper": "#F6F6F7",
  "--ink": "#131418",
  "--mute": "#55575E",
  "--faint": "#63666D", // 4.95:1 on paper — labels are text, not decoration
  "--accent": "#6E2A4F",
  "--rule": "rgba(19,20,24,0.16)",
} as React.CSSProperties;

export default function Editorial() {
  return (
    <div
      style={P}
      className={`${fraunces.variable} ${instrument.variable} bg-[var(--ground)] text-[var(--ink)]`}
    >
      <div className="font-[family-name:var(--f-body)]">
        {/* Masthead */}
        <header className="flex items-baseline justify-between border-b-2 border-[var(--ink)] px-6 py-4 sm:px-10">
          <span className="font-[family-name:var(--f-display)] text-2xl font-semibold tracking-[-0.02em]">
            DCO
          </span>
          <span className="text-[0.62rem] uppercase tracking-[0.24em] text-[var(--mute)]">
            Independent web studio · Est. 2026
          </span>
        </header>

        {/* Hero — asymmetric, editorial */}
        <section className="border-b border-[var(--rule)] px-6 py-16 sm:px-10 md:py-24">
          <p className="mb-8 text-[0.62rem] uppercase tracking-[0.28em] text-[var(--accent)]">
            The standard
          </p>
          <h1 className="max-w-[13ch] font-[family-name:var(--f-display)] text-[clamp(3rem,10vw,8rem)] font-normal leading-[0.92] tracking-[-0.03em] text-balance">
            Precision is the{" "}
            <em className="font-light italic text-[var(--accent)]">aesthetic</em>.
          </h1>

          <div className="mt-12 grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-16">
            <p className="text-lg leading-[1.7] text-[var(--mute)]">
              <span className="float-left mt-1 mr-2 font-[family-name:var(--f-display)] text-[3.4rem] leading-[0.78] text-[var(--ink)]">
                W
              </span>
              e design at the edge of restraint — hairline rules, deliberate space, motion
              that answers rather than announces. The result feels inevitable and measures
              faster than anything else in your category.
            </p>
            <div className="flex flex-col gap-4 self-end">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="bg-[var(--ink)] px-6 py-3 text-[0.7rem] uppercase tracking-[0.16em] text-[var(--ground)] transition-colors hover:bg-[var(--accent)]"
                >
                  {HERO.cta}
                </a>
                <a
                  href="#"
                  className="border border-[var(--ink)] px-6 py-3 text-[0.7rem] uppercase tracking-[0.16em] transition-colors hover:bg-[var(--ink)] hover:text-[var(--ground)]"
                >
                  {HERO.alt}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Budgets — as an editorial data strip */}
        <section className="border-b border-[var(--rule)] px-6 py-10 sm:px-10">
          <div className="flex flex-wrap items-end gap-x-14 gap-y-6">
            <p className="max-w-[16ch] font-[family-name:var(--f-display)] text-2xl leading-tight">
              We budget under the threshold.
            </p>
            {BUDGETS.map((b) => (
              <div key={b.metric}>
                <div className="text-[0.6rem] uppercase tracking-[0.2em] text-[var(--faint)]">
                  {b.metric}
                </div>
                <div className="mt-1 font-[family-name:var(--f-display)] text-3xl tabular-nums text-[var(--accent)]">
                  {b.dco}
                </div>
                <div className="text-[0.6rem] tracking-wide text-[var(--faint)] line-through">
                  {b.google}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tiers */}
        <section className="border-b border-[var(--rule)] px-6 py-16 sm:px-10">
          <h2 className="mb-10 max-w-[18ch] font-[family-name:var(--f-display)] text-[clamp(1.8rem,4vw,3rem)] leading-[1.05] tracking-[-0.02em] text-balance">
            Three ways to buy.
          </h2>
          <div className="grid gap-px bg-[var(--rule)] sm:grid-cols-3">
            {TIERS.map((t) => (
              <div key={t.id} className="flex flex-col gap-3 bg-[var(--ground)] p-6">
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-[var(--accent)]">
                  Package {t.id}
                </span>
                <h3 className="font-[family-name:var(--f-display)] text-2xl leading-tight sm:min-h-[3.6rem]">
                  {t.name}
                </h3>
                <div className="font-[family-name:var(--f-display)] text-4xl tabular-nums">
                  {t.price}
                </div>
                <div className="text-[0.62rem] uppercase tracking-[0.16em] text-[var(--faint)]">
                  {t.weeks}
                </div>
                <p className="mt-2 border-t border-[var(--rule)] pt-3 text-sm leading-relaxed text-[var(--mute)]">
                  {t.focus}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Work */}
        <section className="px-6 py-16 sm:px-10">
          <p className="mb-3 text-[0.62rem] uppercase tracking-[0.24em] text-[var(--accent)]">
            Selected work
          </p>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
            <Image
              src={WORK_ITEM.image}
              alt={WORK_ITEM.alt}
              width={1400}
              height={1050}
              sizes="(max-width: 768px) 100vw, 760px"
              className="w-full border border-[var(--rule)]"
            />
            <div className="flex flex-col gap-4">
              <h3 className="font-[family-name:var(--f-display)] text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.02em]">
                {WORK_ITEM.name}
              </h3>
              <p className="max-w-[42ch] leading-relaxed text-[var(--mute)]">
                {WORK_ITEM.summary}
              </p>
              <dl className="mt-2 flex flex-col gap-1.5 border-t border-[var(--rule)] pt-4 text-sm">
                {[
                  ["Sector", WORK_ITEM.sector],
                  ["Scope", WORK_ITEM.scope],
                  ["Year", WORK_ITEM.year],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6">
                    <dt className="text-[0.62rem] uppercase tracking-[0.18em] text-[var(--faint)]">
                      {k}
                    </dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
