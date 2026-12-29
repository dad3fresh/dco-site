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
src/lib/pricing.ts            the three packages and care plans — edit prices & features here
src/lib/vitals.ts             live page measurements, shared by every widget
src/components/               comparison table, live vitals, speed comparison, scroll reveals
src/fonts/                    self-hosted woff2 (see below)
src/app/studies/              design explorations, noindex, kept for reference
```

## Things that will bite you if you don't know them

**Prices live in one file.** `src/lib/pricing.ts`. Each package has a flat
`price`, a card `features` list, and a row in `COMPARE` for the side-by-side
table. Change a package there and the cards and table both follow.

**Spec sheets are generated, then committed.** Each package has a one-page
sheet at `/specs/<id>`; `npm run specs` (with `npm run dev` running) prints
them to `public/specs/*.pdf` using your installed Chrome or Edge. Rerun it
after changing anything in `pricing.ts`, or the PDFs go stale.

**Spec sheets are not gated.** Every package links straight to its PDF. The
form below is optional: a copy by email, or a Zoom call.

**The form needs email keys.** `src/app/api/interest/route.ts`
emails the prospect their PDF and emails you the lead, via Resend. Set
`RESEND_API_KEY` and `LEADS_FROM` (a sender on a domain verified in Resend)
in Vercel. Optional `LEADS_TO` overrides where lead alerts go. Without the
key, visitors still get the PDF on screen, but the lead only appears in the
Vercel function logs.

**Fonts are committed, on purpose.** `next/font/google` fetches typefaces at
*build* time, which made deploys depend on Google being reachable — it failed
three builds. Everything now uses `next/font/local` against `src/fonts/`. Don't
"tidy up" those woff2 files.

**One accent colour.** Blue. Green means "taking work" or a pass mark, nothing
else. `--flame` exists only for the archived studies.

**Outside numbers need a source.** `SpeedCompare.tsx` uses the HTTP Archive's
2025 Web Almanac, linked on the page. Our own numbers are measured live.

**The vitals widgets grade against our budget, not Google's.** It will show
"missed" when the page exceeds the number we publish, even though
Google would still call it good. That's deliberate — a claim you can't fail
isn't a claim.

**No border radius, no blurred shadows.** Shadows are solid offsets. This is
written down in `globals.css` because it's what keeps the design coherent as
pages get added.

## Known issue

Lighthouse's default *simulated* mobile run (what PageSpeed Insights shows)
reports LCP around 2.6–2.9s, over the 1.8s budget the site publishes. With the
same slow-4G throttling actually applied (`--throttling-method=devtools`) the
local production build measures 1.5–1.7s, since `inlineCss` was turned on in
`next.config.ts`. Desktop is about 0.6s.
