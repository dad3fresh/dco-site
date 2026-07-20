import Image from "next/image";
import localFont from "next/font/local";
import { BUDGETS, HERO, TIERS, WORK_ITEM } from "@/lib/studyContent";

/*
 * BRUTALIST — blocks, hard shadows, saturated fills.
 *
 * The loudest of the three, and the only one with a positioning argument
 * attached: the raw, obviously hand-built look is currently the clearest way
 * to signal a site was NOT generated. Offset shadows are solid, never blurred
 * — a blurred shadow is the soft-focus depth this style exists to reject.
 */

const archivo = localFont({
  src: "../../../fonts/Archivo.woff2",
  variable: "--f-display",
  weight: "100 900",
  display: "swap",
});
const plex = localFont({
  src: "../../../fonts/IBMPlexMono.woff2",
  variable: "--f-mono",
  weight: "400",
  display: "swap",
});

const P = {
  "--ground": "#E8E4DA",
  "--panel": "#FFFFFF",
  "--ink": "#0A0A0A",
  "--mute": "#4A4A4A",
  "--blue": "#2B2AE0",
  "--flame": "#FF5C2B",
  "--acid": "#00C46A",
} as React.CSSProperties;

const shadow = { boxShadow: "6px 6px 0 var(--ink)" };

export default function Brutalist() {
  /*
   * Each fill carries its own foreground. White on the acid green measured
   * 2.31:1 and on the flame 3.08:1 — both illegible, and green failed even at
   * display sizes. Black on a saturated fill is the authentic brutalist move
   * anyway; only the deep blue is dark enough to take white.
   */
  const fills = [
    { bg: "var(--blue)", fg: "var(--panel)" },
    { bg: "var(--flame)", fg: "var(--ink)" },
    { bg: "var(--acid)", fg: "var(--ink)" },
  ];

  return (
    <div
      style={P}
      className={`${archivo.variable} ${plex.variable} bg-[var(--ground)] text-[var(--ink)]`}
    >
      <div className="font-[family-name:var(--f-mono)]">
        <header className="flex items-center justify-between border-b-[3px] border-[var(--ink)] bg-[var(--panel)] px-6 py-4 sm:px-10">
          <span className="font-[family-name:var(--f-display)] text-2xl font-black tracking-[-0.04em]">
            DCO
          </span>
          <span className="border-2 border-[var(--ink)] bg-[var(--acid)] px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em]">
            Taking work
          </span>
        </header>

        {/* Hero */}
        <section className="border-b-[3px] border-[var(--ink)] px-6 py-16 sm:px-10 md:py-24">
          <p className="mb-6 inline-block border-2 border-[var(--ink)] bg-[var(--flame)] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[var(--ink)]">
            The standard
          </p>
          {/* The highlight is inline-block, not inline: an inline background box
              is sized from font-size, so at leading below ~1 it grows past its
              own line box and clips the line above. */}
          <h1 className="max-w-[12ch] font-[family-name:var(--f-display)] text-[clamp(3rem,11vw,9rem)] font-black leading-[0.95] tracking-[-0.055em] uppercase text-balance">
            Precision is the{" "}
            <span className="inline-block bg-[var(--blue)] px-3 leading-[0.9] text-[var(--panel)]">
              aesthetic
            </span>
          </h1>
          <p className="mt-10 max-w-[50ch] font-[family-name:var(--f-mono)] text-base leading-relaxed text-[var(--mute)]">
            {HERO.sub}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#"
              style={shadow}
              className="border-[3px] border-[var(--ink)] bg-[var(--blue)] px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--panel)] transition-transform hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
            >
              {HERO.cta}
            </a>
            <a
              href="#"
              style={shadow}
              className="border-[3px] border-[var(--ink)] bg-[var(--panel)] px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-transform hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
            >
              {HERO.alt}
            </a>
          </div>
        </section>

        {/* Budgets as blocks */}
        <section className="grid border-b-[3px] border-[var(--ink)] sm:grid-cols-3">
          {BUDGETS.map((b, i) => (
            <div
              key={b.metric}
              className="border-b-[3px] border-[var(--ink)] p-6 last:border-b-0 sm:border-r-[3px] sm:border-b-0 sm:last:border-r-0"
              style={{ background: fills[i].bg, color: fills[i].fg }}
            >
              <div className="text-[0.62rem] font-semibold uppercase tracking-[0.16em]">
                {b.metric}
              </div>
              <div className="mt-1 font-[family-name:var(--f-display)] text-5xl font-black tabular-nums tracking-[-0.04em]">
                {b.dco}
              </div>
              <div className="mt-1 text-[0.62rem] opacity-75">Google allows {b.google}</div>
            </div>
          ))}
        </section>

        {/* Tiers */}
        <section className="border-b-[3px] border-[var(--ink)] px-6 py-16 sm:px-10">
          <h2 className="mb-10 max-w-[20ch] font-[family-name:var(--f-display)] text-[clamp(1.9rem,5vw,3.4rem)] font-black uppercase leading-[0.95] tracking-[-0.04em] text-balance">
            Three ways to buy
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {TIERS.map((t, i) => (
              <div
                key={t.id}
                style={shadow}
                className="flex flex-col gap-3 border-[3px] border-[var(--ink)] bg-[var(--panel)] p-5"
              >
                <span
                  className="inline-block w-fit border-2 border-[var(--ink)] px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.12em]"
                  style={{ background: fills[i].bg, color: fills[i].fg }}
                >
                  Package {t.id}
                </span>
                <h3 className="font-[family-name:var(--f-display)] text-xl font-extrabold uppercase leading-tight tracking-[-0.02em] sm:min-h-[3.2rem]">
                  {t.name}
                </h3>
                <div className="font-[family-name:var(--f-display)] text-4xl font-black tabular-nums tracking-[-0.04em]">
                  {t.price}
                </div>
                <div className="text-[0.62rem] uppercase tracking-[0.12em] text-[var(--mute)]">
                  {t.weeks}
                </div>
                <p className="mt-2 border-t-2 border-[var(--ink)] pt-3 text-[0.82rem] leading-relaxed text-[var(--mute)]">
                  {t.focus}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Work */}
        <section className="px-6 py-16 sm:px-10">
          <p className="mb-6 inline-block border-2 border-[var(--ink)] bg-[var(--ink)] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[var(--panel)]">
            Selected work
          </p>
          <div
            style={shadow}
            className="border-[3px] border-[var(--ink)] bg-[var(--panel)]"
          >
            <Image
              src={WORK_ITEM.image}
              alt={WORK_ITEM.alt}
              width={1400}
              height={1050}
              sizes="(max-width: 768px) 100vw, 1000px"
              className="w-full border-b-[3px] border-[var(--ink)]"
            />
            <div className="flex flex-wrap items-start justify-between gap-6 p-6">
              <div className="max-w-[46ch]">
                <h3 className="font-[family-name:var(--f-display)] text-2xl font-black uppercase tracking-[-0.03em]">
                  {WORK_ITEM.name}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-[var(--mute)]">
                  {WORK_ITEM.summary}
                </p>
              </div>
              <dl className="flex flex-col gap-1.5 text-[0.8rem]">
                {[
                  ["Sector", WORK_ITEM.sector],
                  ["Scope", WORK_ITEM.scope],
                  ["Year", WORK_ITEM.year],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-8">
                    <dt className="font-semibold uppercase tracking-[0.12em] text-[var(--mute)]">
                      {k}
                    </dt>
                    <dd className="font-semibold">{v}</dd>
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
