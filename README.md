# DCO — agency site

Next.js 16 (App Router, Turbopack) · Tailwind v4 · TypeScript.

## Running it on a new machine

1. **Install Node 20.9+** — [nodejs.org](https://nodejs.org) LTS.
   On Windows, [nvm-windows](https://github.com/coreybutler/nvm-windows) if you
   want version switching. Built and tested on Node 24.18.
2. **Install dependencies** — regenerates the ~450 MB `node_modules` that is
   deliberately not in the repo:
   ```
   npm install
   ```
3. **Run it:**
   ```
   npm run dev     # http://localhost:3000
   ```

Other scripts:

```
npm run build     # production build
npm start         # serve the production build
npx eslint src    # lint
npx tsc --noEmit  # typecheck
```

## Layout

```
src/app/page.tsx              homepage
src/app/globals.css           design tokens + the brutalist utilities
src/lib/pricing.ts            the whole pricing model — edit prices here
src/components/               calculator, live vitals footer
src/fonts/                    self-hosted woff2 (see below)
src/app/studies/              design explorations, noindex, kept for reference
```

## Things that will bite you if you don't know them

**Prices live in one file.** `src/lib/pricing.ts`. Each tier has a `base` and a
`ceiling`; add-ons and scale rates are *percentages of their own tier*, so
re-pricing a tier updates everything downstream automatically. If you change a
`base`, check the derived `step` still lands inside the `ceiling` at max scale —
`(ceiling - base) / (max - included)`.

**Fonts are committed, on purpose.** `next/font/google` fetches typefaces at
*build* time, which made deploys depend on Google being reachable — it failed
three builds. Everything now uses `next/font/local` against `src/fonts/`. Don't
"tidy up" those woff2 files.

**The vitals footer grades against our budget, not Google's.** It will show
"missed" in orange when the page exceeds the number we publish, even though
Google would still call it good. That's deliberate — a claim you can't fail
isn't a claim.

**No border radius, no blurred shadows.** Shadows are solid offsets. This is
written down in `globals.css` because it's what keeps the design coherent as
pages get added.

## Known issue

Mobile Lighthouse LCP is **2.6s** against the 1.8s budget the site publishes
(desktop is 0.5s). ~82% of it is render delay, not payload — fonts and
hydration on the critical path. Worth fixing before launch, since the site's
whole argument is that its claims are measurable.
