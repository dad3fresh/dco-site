import Image from "next/image";
import localFont from "next/font/local";
import { BUDGETS, HERO, TIERS, WORK_ITEM } from "@/lib/studyContent";

/*
 * NOCTURNE — depth and warmth on an inky ground.
 *
 * The ground carries a violet undertone rather than neutral black, and the
 * accent is brass, not the acid-green or vermilion that usually gets bolted
 * onto a dark theme. Styling comes from light: a soft radial bloom behind the
 * headline and warm hairlines, so the work itself supplies the colour.
 */

const bricolage = localFont({
  src: "../../../fonts/Bricolage.woff2",
  variable: "--f-display",
  weight: "200 800",
  display: "swap",
});
const archivo = localFont({
  src: "../../../fonts/Archivo.woff2",
  variable: "--f-body",
  weight: "100 900",
  display: "swap",
});

const P = {
  "--ground": "#0C0B10",
  "--raise": "#15131B",
  "--ink": "#EDE9E3",
  "--mute": "#9A93A3",
  "--faint": "#888295", // 4.97:1 on ground, 4.71:1 on raised panels
  "--brass": "#C9A227",
  "--brass-soft": "rgba(201,162,39,0.14)",
  "--rule": "rgba(237,233,227,0.14)",
} as React.CSSProperties;

export default function Nocturne() {
  return (
    <div
      style={P}
      className={`${bricolage.variable} ${archivo.variable} bg-[var(--ground)] text-[var(--ink)]`}
    >
      <div className="font-[family-name:var(--f-body)]">
        <header className="flex items-center justify-between border-b border-[var(--rule)] px-6 py-5 sm:px-10">
          <span className="font-[family-name:var(--f-display)] text-xl font-semibold tracking-[-0.03em]">
            DCO
          </span>
          <span className="text-[0.6rem] uppercase tracking-[0.22em] text-[var(--faint)]">
            Independent web studio
          </span>
        </header>

        {/* Hero with a bloom behind the type */}
        <section className="relative overflow-hidden border-b border-[var(--rule)] px-6 py-24 sm:px-10 md:py-36">
          {/* Two blooms, not one: a brass key light behind the headline and a
              cooler violet fill offset from it. A single centred glow reads as
              a stock gradient; offsetting them reads as lighting. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-[18%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(201,162,39,0.42) 0%, rgba(201,162,39,0.16) 40%, transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-20 right-[8%] h-[30rem] w-[30rem] rounded-full blur-[120px]"
            style={{
              background:
                "radial-gradient(circle, rgba(108,72,168,0.34) 0%, rgba(108,72,168,0.12) 45%, transparent 72%)",
            }}
          />
          <div className="relative">
            <p className="mb-6 flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.26em] text-[var(--brass)]">
              <span className="inline-block h-px w-8 bg-[var(--brass)]" />
              The standard
            </p>
            <h1 className="max-w-[13ch] font-[family-name:var(--f-display)] text-[clamp(2.8rem,9vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-balance">
              Precision is the aesthetic.
            </h1>
            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-[var(--mute)]">
              {HERO.sub}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#"
                className="bg-[var(--brass)] px-6 py-3 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#17140A] transition-opacity hover:opacity-90"
              >
                {HERO.cta}
              </a>
              <a
                href="#"
                className="border border-[var(--rule)] px-6 py-3 text-[0.7rem] uppercase tracking-[0.14em] text-[var(--mute)] transition-colors hover:border-[var(--brass)] hover:text-[var(--ink)]"
              >
                {HERO.alt}
              </a>
            </div>
          </div>
        </section>

        {/* Budgets */}
        <section className="border-b border-[var(--rule)] px-6 py-12 sm:px-10">
          <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <p className="max-w-[26ch] font-[family-name:var(--f-display)] text-2xl leading-snug tracking-[-0.02em]">
              We budget 30% under Google&rsquo;s floor.
            </p>
            <div className="flex flex-wrap gap-10">
              {BUDGETS.map((b) => (
                <div key={b.metric}>
                  <div className="text-[0.58rem] uppercase tracking-[0.2em] text-[var(--faint)]">
                    {b.metric}
                  </div>
                  <div className="mt-1 font-[family-name:var(--f-display)] text-3xl tabular-nums text-[var(--brass)]">
                    {b.dco}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tiers as raised panels */}
        <section className="border-b border-[var(--rule)] px-6 py-20 sm:px-10">
          <h2 className="mb-10 max-w-[20ch] font-[family-name:var(--f-display)] text-[clamp(1.8rem,4vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-balance">
            Three ways to buy.
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {TIERS.map((t) => (
              <div
                key={t.id}
                className="group flex flex-col gap-3 border border-[var(--rule)] bg-[var(--raise)] p-6 transition-colors hover:border-[var(--brass)]"
              >
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-[var(--brass)]">
                  Package {t.id}
                </span>
                <h3 className="font-[family-name:var(--f-display)] text-xl font-semibold leading-tight tracking-[-0.02em] sm:min-h-[3.2rem]">
                  {t.name}
                </h3>
                <div className="font-[family-name:var(--f-display)] text-4xl tabular-nums tracking-[-0.03em]">
                  {t.price}
                </div>
                <div className="text-[0.6rem] uppercase tracking-[0.16em] text-[var(--faint)]">
                  {t.weeks}
                </div>
                <p className="mt-2 border-t border-[var(--rule)] pt-3 text-sm leading-relaxed text-[var(--mute)]">
                  {t.focus}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Work — bright imagery against the dark ground */}
        <section className="px-6 py-20 sm:px-10">
          <p className="mb-6 text-[0.62rem] uppercase tracking-[0.24em] text-[var(--brass)]">
            Selected work
          </p>
          <div className="overflow-hidden border border-[var(--rule)] bg-[var(--raise)]">
            <Image
              src={WORK_ITEM.image}
              alt={WORK_ITEM.alt}
              width={1400}
              height={1050}
              sizes="(max-width: 768px) 100vw, 1000px"
              className="w-full"
            />
            <div className="flex flex-wrap items-start justify-between gap-6 border-t border-[var(--rule)] p-6">
              <div className="max-w-[46ch]">
                <h3 className="font-[family-name:var(--f-display)] text-2xl font-semibold tracking-[-0.02em]">
                  {WORK_ITEM.name}
                </h3>
                <p className="mt-2 leading-relaxed text-[var(--mute)]">{WORK_ITEM.summary}</p>
              </div>
              <dl className="flex flex-col gap-1.5 text-sm">
                {[
                  ["Sector", WORK_ITEM.sector],
                  ["Scope", WORK_ITEM.scope],
                  ["Year", WORK_ITEM.year],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-8">
                    <dt className="text-[0.58rem] uppercase tracking-[0.18em] text-[var(--faint)]">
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
