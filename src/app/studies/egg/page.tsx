import type { Metadata } from "next";
import localFont from "next/font/local";
import "./egg.css";

export const metadata: Metadata = {
  title: "Easter egg studies — DCO",
  robots: { index: false, follow: false },
};

const archivo = localFont({
  src: "../../../fonts/Archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});
const plex = localFont({
  src: "../../../fonts/IBMPlexMono.woff2",
  variable: "--font-plex-mono",
  weight: "400",
  display: "swap",
});

/** Fixed sparkle positions — random placement would shift between renders. */
const SPARKS = [
  { top: "-6%", left: "6%", delay: "0ms" },
  { top: "58%", left: "-3%", delay: "220ms" },
  { top: "-10%", left: "44%", delay: "440ms" },
  { top: "74%", left: "38%", delay: "660ms" },
  { top: "4%", left: "82%", delay: "300ms" },
  { top: "66%", left: "94%", delay: "540ms" },
];

const H1 =
  "max-w-[15ch] font-display text-[clamp(2.4rem,9vw,7rem)] font-black uppercase leading-[0.9] tracking-[-0.055em] text-balance";

function Variant({
  n,
  name,
  verdict,
  children,
}: {
  n: string;
  name: string;
  verdict: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b-[3px] border-ink px-5 py-14 sm:px-8">
      <div className="mb-8 flex flex-wrap items-start gap-x-5 gap-y-3">
        <span className="brut-flat flex size-12 shrink-0 items-center justify-center bg-blue font-display text-xl font-black text-[var(--on-blue)]">
          {n}
        </span>
        <div>
          <h2 className="font-display text-2xl font-black uppercase tracking-[-0.03em]">
            {name}
          </h2>
          <p className="mt-1 max-w-[62ch] font-mono text-[0.72rem] leading-relaxed text-mute">
            {verdict}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

export default function EggStudies() {
  return (
    <div className={`${archivo.variable} ${plex.variable} font-mono`}>
      <div className="border-b-[3px] border-ink bg-flame px-5 py-3 sm:px-8">
        <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--on-flame)]">
          Hover the blue word in each. Keyboard: tab to it.
        </p>
      </div>

      <Variant
        n="01"
        name="Self-aware"
        verdict="The word goes gaudy and the page admits it. Every gradient stop clears 4.5:1 against white, so it stays legible at its worst. The footnote is the joke — without it this is just a flourish on a headline that says flourishes are banned."
      >
        <div className="egg-host relative inline-block">
          <h1 className={H1}>
            Nothing here is{" "}
            <span className="relative inline-block">
              <span tabIndex={0} className="egg-gaudy">
                decorative
              </span>
              <span className="egg-sparkles" aria-hidden="true">
                {SPARKS.map((s) => (
                  <span key={s.left + s.top} style={{ top: s.top, left: s.left, animationDelay: s.delay }}>
                    ✦
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <span className="egg-footnote mt-4 font-mono text-[0.8rem] text-mute">
            * except this bit
          </span>
        </div>
      </Variant>

      <Variant
        n="04"
        name="Brutalist glitch"
        verdict="RGB channel split, letter jitter, a tear band sweeping down. Stays inside the aesthetic instead of contradicting it — reads as craft rather than as a gag. Cooler, but it makes no argument."
      >
        <div className="egg-host relative inline-block">
          <h1 className={H1}>
            Nothing here is{" "}
            <span className="relative inline-block">
              <span tabIndex={0} data-text="decorative" className="egg-glitch">
                decorative
                <span className="egg-glitch-band" aria-hidden="true">
                  <i />
                </span>
              </span>
            </span>
          </h1>
        </div>
      </Variant>

      <section className="px-5 py-10 sm:px-8">
        <p className="max-w-[68ch] font-mono text-[0.72rem] leading-relaxed text-mute">
          Both animate transform, opacity and background-position only — nothing that
          triggers layout. Both collapse to a static state under{" "}
          <code className="text-blue">prefers-reduced-motion</code>: 01 still turns colourful
          and still shows the footnote, 04 still splits, they just hold still.
        </p>
      </section>
    </div>
  );
}
