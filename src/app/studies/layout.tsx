import type { Metadata } from "next";
import Link from "next/link";
import { STUDIES } from "@/lib/studyContent";

// Internal comparison tool, not a public page.
export const metadata: Metadata = {
  title: "Design studies — DCO",
  robots: { index: false, follow: false },
};

export default function StudiesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-50 flex flex-wrap items-center gap-x-1 gap-y-2 border-b border-white/15 bg-[#0d1014]/95 px-4 py-2.5 backdrop-blur">
        <Link
          href="/"
          className="mr-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-white"
        >
          ← DCO
        </Link>
        {STUDIES.map((s) => (
          <Link
            key={s.slug}
            href={`/studies/${s.slug}`}
            className="border border-white/20 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/70 transition-colors hover:border-white/60 hover:text-white"
          >
            {s.name}
          </Link>
        ))}
        <span className="ml-auto hidden font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/35 sm:block">
          Same content · three treatments
        </span>
      </nav>
      {children}
    </div>
  );
}
