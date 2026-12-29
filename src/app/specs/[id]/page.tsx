import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CALLS,
  CARE_PLANS,
  CONTACT_EMAIL,
  PACKAGES,
  PACKAGE_ORDER,
  SPECS,
  money,
  type PackageId,
} from "@/lib/pricing";

/*
 * One-page spec sheet per package, sized to US Letter.
 *
 * This page is the source of the PDFs in public/specs/. `npm run specs`
 * prints it with headless Edge/Chrome, so what you see here is what a
 * prospect receives. Rerun it after changing anything in pricing.ts.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return PACKAGE_ORDER.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = PACKAGES[id as PackageId];
  return {
    title: p ? `${p.name} — spec sheet — DCO` : "Spec sheet — DCO",
    robots: { index: false, follow: false },
  };
}

/** One accent across every sheet, same as the site. */
const FILL = "bg-blue text-[var(--on-blue)]";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 font-mono text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-faint">
      {children}
    </h2>
  );
}

export default async function SpecSheetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = PACKAGES[id as PackageId];
  if (!p) notFound();
  const s = SPECS[p.id];

  return (
    <main className="sheet flex flex-1 flex-col items-center gap-6 px-4 py-10 print:p-0">
      {/* Letter page, no printer margins: the sheet draws its own. */}
      <style>{`@page { size: letter; margin: 0; }`}</style>

      <a
        href={`/specs/${s.file}`}
        download
        className="brut press bg-blue px-5 py-3 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[var(--on-blue)] print:hidden"
      >
        Download PDF
      </a>

      <article className="brut flex h-[11in] w-[8.5in] flex-col bg-panel text-ink print:border-0 print:shadow-none">
        <header className="flex items-center justify-between border-b-[3px] border-ink px-[0.5in] py-3">
          <span className="font-display text-2xl font-black tracking-[-0.05em]">DCO</span>
          <span className="font-mono text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-faint">
            Web development · Package spec sheet
          </span>
        </header>

        <section className="grid grid-cols-[1fr_auto] items-end gap-6 border-b-[3px] border-ink px-[0.5in] py-3">
          <div>
            <span
              className={`brut-flat inline-block px-2 py-0.5 font-mono text-[0.58rem] font-semibold uppercase tracking-[0.12em] ${FILL}`}
            >
              {p.pages} · {p.delivery} delivery
            </span>
            <h1 className="mt-3 font-display text-[2.6rem] font-black uppercase leading-[0.92] tracking-[-0.045em]">
              {p.name}
            </h1>
            <p className="mt-3 max-w-[46ch] text-[0.82rem] leading-relaxed text-mute">
              {s.bestFor}
            </p>
          </div>
          <div className={`brut-sm px-5 py-4 text-right ${FILL}`}>
            <div className="font-mono text-[0.55rem] font-semibold uppercase tracking-[0.16em] opacity-80">
              Flat price
            </div>
            <div className="font-display text-5xl font-black leading-none tracking-[-0.05em] tabular-nums">
              {money(p.price)}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 border-b-[3px] border-ink">
          <div className="border-r-[3px] border-ink px-[0.5in] py-3 pr-6">
            <Label>What&rsquo;s included</Label>
            <ul className="flex flex-col gap-1 text-[0.76rem] leading-snug">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1 size-2 shrink-0 bg-blue" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="py-3 pr-[0.5in] pl-6">
            <Label>What we&rsquo;ll need from you</Label>
            <ul className="flex flex-col gap-1 text-[0.76rem] leading-snug text-mute">
              {s.youProvide.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1 size-2 shrink-0 border-2 border-ink" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[0.58rem] leading-relaxed text-faint">
              The delivery clock starts once we have your content.
            </p>
          </div>
        </section>

        <section className="border-b-[3px] border-ink px-[0.5in] py-3">
          <Label>How it runs</Label>
          <ol className="grid grid-cols-4 border-[3px] border-ink">
            {s.process.map(([step, what], i) => (
              <li key={step} className="border-r-[3px] border-ink p-3 last:border-r-0">
                <span className="font-mono text-[0.58rem] font-semibold text-faint">
                  0{i + 1}
                </span>
                <span className="mt-0.5 block font-display text-sm font-black uppercase tracking-[-0.02em]">
                  {step}
                </span>
                <span className="mt-1 block text-[0.68rem] leading-snug text-mute">{what}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex-1 px-[0.5in] py-3">
          <Label>Want to talk it through first? Book a Zoom call</Label>
          <div className="grid grid-cols-2 gap-4">
            {Object.values(CALLS).map((c) => (
              <div key={c.name} className="brut-flat p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-sm font-black uppercase tracking-[-0.02em]">
                    {c.name} · {c.minutes} min
                  </span>
                  <span className="font-display text-xl font-black tabular-nums">
                    {c.price ? money(c.price) : "Free"}
                  </span>
                </div>
                <p className="mt-1 text-[0.68rem] leading-snug text-mute">{c.pitch}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[0.72rem] leading-snug text-mute">
            {s.next} After launch, an optional care plan from {money(CARE_PLANS[0].price)} a month covers
            hosting, updates and small edits.
          </p>
        </section>

        <footer className="flex items-center justify-between bg-ink px-[0.5in] py-3 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-ground">
          <span>Ready to start? Email us</span>
          <span className="bg-blue px-2 py-1 text-[var(--on-blue)] normal-case tracking-normal">
            {CONTACT_EMAIL}
          </span>
        </footer>
      </article>
    </main>
  );
}
