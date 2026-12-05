import Image from "next/image";
import InterestForm from "@/components/InterestForm";
import PackageCompare from "@/components/PackageCompare";
import VitalsFooter from "@/components/VitalsFooter";
import { CONTACT_EMAIL, PACKAGES, PACKAGE_ORDER, money } from "@/lib/pricing";

const BUDGETS = [
  { metric: "LCP", google: "2.5s", dco: "1.8s", what: "Hero render", fill: "bg-blue text-[var(--on-blue)]" },
  { metric: "INP", google: "200ms", dco: "130ms", what: "Responsiveness", fill: "bg-flame text-[var(--on-flame)]" },
  { metric: "CLS", google: "0.1", dco: "0.05", what: "Visual stability", fill: "bg-acid text-[var(--on-acid)]" },
];

const TICKER = [
  "Business websites",
  "Landing pages",
  "Lead capture",
  "Booking systems",
  "Speed optimization",
  "CRM integration",
];

/** Fixed sparkle positions — random placement would differ between renders. */
const SPARKS = [
  { top: "-8%", left: "5%", delay: "0ms" },
  { top: "60%", left: "-2%", delay: "220ms" },
  { top: "-12%", left: "43%", delay: "440ms" },
  { top: "76%", left: "37%", delay: "660ms" },
  { top: "2%", left: "83%", delay: "300ms" },
  { top: "68%", left: "95%", delay: "540ms" },
];

const CREED = [
  "No stock photography",
  "No carousels",
  "No cookie walls",
  "No 3MB hero videos",
  "No template themes",
  "No lorem ipsum",
];

const WORK = {
  name: "Mile High Above Everybody",
  sector: "Denver streetwear",
  scope: "Storefront design & build",
  year: "2026",
  href: "https://www.milehighabove.com",
  host: "milehighabove.com",
  image: "/work/mile-high-above.webp",
  alt: "Mile High Above Everybody storefront: the Sunday and Crush limited-drop tees in a two-column product grid, each with a limited-window badge and an add-to-cart control.",
  summary:
    "A custom storefront for a Denver streetwear label — not a platform theme. The signature line stays constant while limited drops rotate through, so the merchandising had to carry scarcity without countdown gimmicks.",
  detail: [
    ["Build", "Custom storefront, deployed on Vercel"],
    ["Commerce", "Printful fulfilment, size-variant quick add"],
    ["Merch", "Signature collection plus rotating drops"],
  ] as const,
};

/** Doubled track — the second copy is what makes the loop seamless. */
function Marquee({
  items,
  className = "",
  variant = "",
}: {
  items: string[];
  className?: string;
  variant?: string;
}) {
  return (
    <div className={`overflow-hidden border-y-[3px] border-ink ${className} ${variant}`}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {items.map((t) => (
              <span
                key={t}
                className="flex items-center gap-4 px-6 py-3 font-display text-sm font-extrabold uppercase tracking-[-0.01em] whitespace-nowrap"
              >
                {t}
                <span className="inline-block size-2 shrink-0 bg-flame" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHead({
  n,
  label,
  title,
  fill,
  className = "mb-10",
}: {
  n: string;
  label: string;
  title: string;
  fill: string;
  className?: string;
}) {
  return (
    // items-start, not items-end: against a three-line heading a bottom-aligned
    // number drifts beside the last line instead of anchoring the section.
    <div className={`flex flex-wrap items-start gap-x-6 gap-y-4 ${className}`}>
      <span
        className={`brut-flat flex size-14 shrink-0 items-center justify-center font-display text-2xl font-black ${fill}`}
      >
        {n}
      </span>
      <div>
        <span className="block font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-mute">
          {label}
        </span>
        <h2 className="mt-1 max-w-[22ch] font-display text-[clamp(1.9rem,5vw,3.4rem)] font-black uppercase leading-[0.94] tracking-[-0.04em] text-balance">
          {title}
        </h2>
      </div>
    </div>
  );
}

export default function Home() {
  const fills = [
    "bg-blue text-[var(--on-blue)]",
    "bg-flame text-[var(--on-flame)]",
    "bg-acid text-[var(--on-acid)]",
  ];

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between border-b-[3px] border-ink bg-panel px-5 py-3 sm:px-8">
        <span className="font-display text-2xl font-black tracking-[-0.05em]">DCO</span>
        <nav className="flex items-center gap-2 sm:gap-3">
          {[
            ["Pricing", "#pricing"],
            ["Work", "#work"],
            ["Standard", "#standard"],
            ["Start", "#get-started"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="px-2 py-1 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-mute transition-colors hover:bg-ink hover:text-panel"
            >
              {label}
            </a>
          ))}
          <span className="brut-flat ml-1 hidden bg-acid px-2 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[var(--on-acid)] sm:inline-block">
            Taking work
          </span>
        </nav>
      </header>

      <main className="flex-1">
        {/* ---------- HERO ---------- */}
        <section className="relative overflow-hidden px-5 py-8 sm:px-8 md:py-10">
          <span className="brut-flat mb-5 inline-block -rotate-2 bg-flame px-3 py-1.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[var(--on-flame)]">
            Independent web studio · Denver
          </span>

          <div className="egg-host">
            <h1 className="max-w-[15ch] font-display text-[clamp(2.4rem,7vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.055em] text-balance">
              Nothing here is{" "}
              <span className="relative inline-block">
                {/* tabIndex so the joke is reachable without a mouse. */}
                <span tabIndex={0} className="egg-word">
                  decorative
                </span>
                <span className="egg-sparkles" aria-hidden="true">
                  {SPARKS.map((s) => (
                    <span
                      key={`${s.left}${s.top}`}
                      style={{ top: s.top, left: s.left, animationDelay: s.delay }}
                    >
                      ✦
                    </span>
                  ))}
                </span>
              </span>
            </h1>

            {/* Reserves its line whether or not it's visible — an element that
                appears on hover would shift the page and dent our own CLS. */}
            <span className="egg-footnote mt-2 font-mono text-[0.8rem] text-mute">
              * except this bit
            </span>
          </div>

          {/* Copy and buttons share a row on wide screens: the hero's job is now to
              hand off to the packages, so it stays short enough to show them. */}
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[52ch] text-[0.95rem] leading-relaxed text-mute">
              Not one pixel, not one animation, not one line of the stack. Everything you see is
              load-bearing — which is why it ships fast, stays fast, and does the job you hired
              it for.
            </p>

            <div className="flex shrink-0 flex-wrap gap-4">
              <a
                href="#pricing"
                className="brut press bg-blue px-6 py-3.5 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-[var(--on-blue)]"
              >
                See packages · from {money(PACKAGES.starter.price)}
              </a>
              <a
                href="#standard"
                className="brut press bg-panel px-6 py-3.5 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.12em]"
              >
                The standard we hold
              </a>
            </div>
          </div>
        </section>

        <Marquee items={TICKER} />

        {/* ---------- PRICING ---------- */}
        <section id="pricing" className="border-b-[3px] border-ink px-5 pt-10 pb-16 sm:px-8">
          {/* Heading and intro share a row on wide screens so the cards clear
              the fold on a laptop. */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <SectionHead
              n="01"
              label="Web development packages"
              title="Which package is right for you?"
              fill="bg-blue text-[var(--on-blue)]"
              className="sm:flex-nowrap"
            />
            <p className="max-w-[44ch] text-sm leading-relaxed text-mute md:pb-1">
              Flat prices, fixed scope, no surprise invoices. Every package is mobile
              responsive and built to the same speed standard as this page.
            </p>
          </div>

          <div className="grid items-start gap-6 md:grid-cols-3">
            {PACKAGE_ORDER.map((id, i) => {
              const p = PACKAGES[id];
              const dark = p.featured;
              return (
                <div
                  key={id}
                  className={`brut press flex flex-col gap-3 p-5 ${
                    dark ? "bg-ink text-ground md:-mt-4" : "bg-panel"
                  }`}
                >
                  <span
                    className={`brut-flat w-fit px-2 py-0.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.1em] ${fills[i]}`}
                  >
                    {dark ? "Most popular" : p.pages}
                  </span>
                  <h3 className="font-display text-xl font-black uppercase leading-tight tracking-[-0.025em]">
                    {p.name}
                  </h3>
                  <div className="font-display text-6xl font-black tabular-nums tracking-[-0.05em]">
                    {money(p.price)}
                  </div>
                  <div
                    className={`font-mono text-[0.64rem] font-semibold uppercase tracking-[0.1em] ${
                      dark ? "opacity-70" : "text-faint"
                    }`}
                  >
                    {p.tagline}
                  </div>
                  <ul
                    className={`mt-1 flex flex-col gap-2 border-t-[3px] pt-4 text-sm ${
                      dark ? "border-ground/40" : "border-ink text-mute"
                    }`}
                  >
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 inline-block size-2 shrink-0 bg-acid"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`#start-${id}`}
                    className={`brut-flat mt-3 px-4 py-3 text-center font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      dark
                        ? "bg-blue text-[var(--on-blue)] hover:bg-flame hover:text-[var(--on-flame)]"
                        : "bg-panel hover:bg-flame hover:text-[var(--on-flame)]"
                    }`}
                  >
                    Get the spec sheet
                  </a>
                </div>
              );
            })}
          </div>

          <div className="mt-14">
            <h3 className="font-display text-2xl font-black uppercase tracking-[-0.03em]">
              Side by side
            </h3>
            <p className="mt-2 mb-5 max-w-[60ch] text-sm leading-relaxed text-mute">
              Everything each package includes, in one place. Need more than fifteen pages or
              something custom? Book a strategy call below and we&rsquo;ll scope it.
            </p>
            <PackageCompare />
          </div>
        </section>

        {/* ---------- WORK ---------- */}
        <section id="work" className="border-b-[3px] border-ink bg-sunken px-5 py-16 sm:px-8">
          <SectionHead
            n="02"
            label="Selected work"
            title="Craft, shown plainly"
            fill="bg-flame text-[var(--on-flame)]"
          />

          <article className="brut bg-panel">
            <a href={WORK.href} target="_blank" rel="noreferrer noopener" className="block">
              <Image
                src={WORK.image}
                alt={WORK.alt}
                width={1400}
                height={1050}
                sizes="(max-width: 768px) 100vw, 1000px"
                className="w-full border-b-[3px] border-ink"
              />
            </a>

            <div className="grid md:grid-cols-[minmax(0,1fr)_18rem]">
              <div className="flex flex-col gap-3 border-b-[3px] border-ink p-5 md:border-r-[3px] md:border-b-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h3 className="font-display text-2xl font-black uppercase tracking-[-0.03em]">
                    {WORK.name}
                  </h3>
                  <a
                    href={WORK.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="brut-flat bg-blue px-2 py-1 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-[var(--on-blue)]"
                  >
                    {WORK.host} ↗
                  </a>
                </div>
                <p className="max-w-[58ch] text-sm leading-relaxed text-mute">{WORK.summary}</p>
              </div>

              <dl className="flex flex-col justify-center gap-2 p-5">
                {[
                  ["Sector", WORK.sector],
                  ["Scope", WORK.scope],
                  ["Year", WORK.year],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-faint">
                      {k}
                    </dt>
                    <dd className="text-right font-mono text-[0.72rem] font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <ul className="grid border-t-[3px] border-ink sm:grid-cols-3">
              {WORK.detail.map(([k, v], i) => (
                <li
                  key={k}
                  className="border-b-[3px] border-ink p-4 last:border-b-0 sm:border-r-[3px] sm:border-b-0 sm:last:border-r-0"
                >
                  <span
                    className={`brut-flat mb-2 inline-block px-2 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.1em] ${fills[i]}`}
                  >
                    {k}
                  </span>
                  <span className="block text-sm text-mute">{v}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <Marquee items={CREED} variant="marquee-rev marquee-fast" className="bg-acid" />

        {/* ---------- STANDARD ---------- */}
        <section id="standard" className="border-b-[3px] border-ink px-5 py-16 sm:px-8">
          <SectionHead
            n="03"
            label="The standard"
            title="A claim you can measure is the only kind worth making"
            fill="bg-acid text-[var(--on-acid)]"
          />

          <p className="mb-8 max-w-[62ch] text-sm leading-relaxed text-mute">
            Google&rsquo;s thresholds are the floor, not the target. We budget roughly 30%
            under each one, so there&rsquo;s headroom for the marketing tag that always
            arrives late. The numbers at the bottom of this page are this page, measured live.
          </p>

          <div className="grid gap-5 sm:grid-cols-3">
            {BUDGETS.map((b) => (
              <div key={b.metric} className={`brut p-5 ${b.fill}`}>
                <div className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em]">
                  {b.metric}
                </div>
                <div className="mt-2 font-display text-6xl font-black tabular-nums tracking-[-0.05em]">
                  {b.dco}
                </div>
                <div className="mt-3 border-t-[3px] border-current/25 pt-2 font-mono text-[0.66rem]">
                  {b.what}
                </div>
                {/* 80%, not 70%: at 0.7 the blend against the flame fill drops
                    to 4.19:1. 0.8 is the floor that clears all three fills. */}
                <div className="mt-0.5 font-mono text-[0.66rem] opacity-80">
                  Google allows {b.google}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- GET STARTED ---------- */}
        <section
          id="get-started"
          className="relative scroll-mt-16 border-b-[3px] border-ink bg-blue px-5 py-20 text-[var(--on-blue)] sm:px-8"
        >
          {/* Targets for the package buttons. The form reads the hash and
              preselects the package; the browser handles the scroll. */}
          {PACKAGE_ORDER.map((id) => (
            <span key={id} id={`start-${id}`} className="absolute top-0 scroll-mt-16" />
          ))}
          <h2 className="max-w-[16ch] font-display text-[clamp(2rem,6vw,4rem)] font-black uppercase leading-[0.92] tracking-[-0.045em] text-balance">
            Get the spec sheet
          </h2>
          <p className="mt-5 mb-10 max-w-[56ch] leading-relaxed opacity-90">
            Pick a package and we&rsquo;ll email you the full spec sheet straight away: what&rsquo;s
            included, what we need from you, and how the build runs. Add a Zoom call if
            you&rsquo;d rather talk it through.
          </p>
          <InterestForm />
          <p className="mt-8 font-mono text-[0.72rem] opacity-90">
            Rather just email?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </main>

      <footer className="flex flex-col gap-6 px-5 py-12 sm:px-8">
        <span className="brut-flat w-fit bg-ink px-3 py-1 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-ground">
          This page, measured live
        </span>
        <VitalsFooter />
        <div className="flex flex-wrap justify-between gap-4 border-t-[3px] border-ink pt-5 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-faint">
          <span>DCO — Denver</span>
          <span>Nothing here is decorative</span>
        </div>
      </footer>
    </>
  );
}
