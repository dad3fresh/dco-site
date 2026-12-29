import Image from "next/image";
import DenverClock from "@/components/DenverClock";
import InterestForm from "@/components/InterestForm";
import PackageCompare from "@/components/PackageCompare";
import ScrollReveal from "@/components/ScrollReveal";
import SpecDownload from "@/components/SpecDownload";
import SpeedCompare from "@/components/SpeedCompare";
import VitalsFooter from "@/components/VitalsFooter";
import { CARE_PLANS, CONTACT_EMAIL, PACKAGES, PACKAGE_ORDER, SPECS, money } from "@/lib/pricing";
import "./home.css";

/** Our budget against Google's threshold. `share` is ours as a fraction of theirs. */
const BUDGETS = [
  { metric: "LCP", google: "2.5s", dco: "1.8s", what: "Hero render", share: 1.8 / 2.5 },
  { metric: "INP", google: "200ms", dco: "130ms", what: "Responsiveness", share: 130 / 200 },
  { metric: "CLS", google: "0.1", dco: "0.05", what: "Visual stability", share: 0.05 / 0.1 },
];

const SERVICES = [
  "Business websites",
  "Landing pages",
  "Lead capture",
  "Booking systems",
  "Speed optimization",
  "CRM integration",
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
  sector: "Denver streetwear, my own label",
  scope: "Storefront design & build",
  year: "2026",
  href: "https://www.milehighabove.com",
  host: "milehighabove.com",
  image: "/work/mile-high-above.webp",
  alt: "Mile High Above Everybody storefront: the Mile High Classic Tee, $30, front and centre in a stacked product carousel, with shop categories above and the brand name set huge behind it.",
  summary:
    "A custom storefront for a Denver streetwear label, not a platform theme. The signature line stays constant while limited drops rotate through, so the merchandising had to carry scarcity without countdown gimmicks.",
  detail: [
    ["Build", "Custom storefront, deployed on Vercel"],
    ["Commerce", "Printful fulfillment, size-variant quick add"],
    ["Merch", "Signature collection plus rotating drops"],
  ] as const,
};

/** Real builds, live now. Each says whose it is, because all three are ours. */
const MORE_WORK = [
  {
    name: "FreshLife",
    kind: "Own project, landing page",
    href: "https://thefresh.life",
    host: "thefresh.life",
    image: "/work/freshlife.webp",
    alt: "FreshLife landing page: You just land, in huge black and red type on cream, above the line Move in, it's done, enjoy life.",
    summary:
      "A landing page for people planning a fresh start in Đà Nẵng, Vietnam. It tells the story, answers the hard questions and points everything at one email list.",
  },
  {
    name: "Dougie Was Here",
    kind: "Own project, landing page",
    href: "https://www.dougiewashere.com",
    host: "dougiewashere.com",
    image: "/work/dougie-was-here-stickers.webp",
    alt: "Dougie Was Here landing page: the name as a huge white-edged sticker on green, beside five selfies and a Last seen in Denver, CO sticker.",
    summary:
      "A sticker wall of selfies with the people Dougie meets. Visitors can add their own photo, each one is approved before it shows, and the last-seen location updates from a phone.",
  },
];

const FAQ: [string, string][] = [
  [
    "Who owns the site?",
    "You do. Once the package is paid for, the code, the content and the domain are yours, and you can take them anywhere.",
  ],
  [
    "What if I hate it?",
    "You'll know before anyone else sees it. You get a live preview link, you tell us what's wrong, and we change it. Nothing launches until you approve it.",
  ],
  [
    "How do revisions work?",
    "Look over the preview and send your changes. Changes inside the package are part of the flat price. If you want something outside it, you get a price first and decide.",
  ],
  [
    "Where is it hosted, and what does that cost?",
    `Pick a care plan and we host it, from ${money(CARE_PLANS[0].price)} a month. Or host it yourself: we'll hand it over ready to deploy.`,
  ],
  [
    "How long does it take?",
    `${PACKAGE_ORDER.map((id) => `${PACKAGES[id].name}: ${PACKAGES[id].delivery}`).join(". ")}. The clock starts once we have your content, and the spec sheet lists exactly what to send.`,
  ],
];

const NAV = [
  ["Pricing", "#pricing"],
  ["Work", "#work"],
  ["FAQ", "#faq"],
  ["Start", "#get-started"],
] as const;

export default function Home() {
  return (
    <div className="home">
      <ScrollReveal />
      <header className="nav">
        <div className="container nav-inner">
          <p className="brand">
            <span className="wordmark">DCO</span>
            <span className="brand-line">Independent web studio, Denver</span>
          </p>
          <nav aria-label="Sections" className="nav-links">
            {NAV.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <span className="status">Taking work</span>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* ---------- HERO: the headline edge to edge, then the three prices ---------- */}
        <section className="hero">
          <div className="corners">
            <span>Denver, CO</span>
            <span>Est. 2026</span>
            <DenverClock />
          </div>

          <div className="egg-host">
            <h1>
              <span className="hero-line">Nothing here</span>{" "}
              <span className="hero-line">
                is{" "}
                <span className="egg" data-word="decorative">
                  {/* tabIndex so the joke is reachable without a mouse. */}
                  <span tabIndex={0} className="egg-word">
                    decorative
                  </span>
                </span>
              </span>
            </h1>
          </div>

          <div className="container hero-grid">
            <div className="hero-text">
              <p className="lead">
                Everything you see is load-bearing, which is why it ships fast, stays fast,
                and does the job you hired it for.
              </p>
              <div className="actions">
                <a href="#pricing" className="btn btn-primary">
                  See packages from {money(PACKAGES.starter.price)}
                </a>
                <p className="egg-footnote">* except this bit</p>
              </div>
            </div>

            <figure className="ladder">
              <ol>
                {PACKAGE_ORDER.map((id) => {
                  const p = PACKAGES[id];
                  return (
                    <li key={id} className={p.featured ? "is-featured" : undefined}>
                      <a href={`#package-${id}`}>
                        <span className="ladder-name">{p.name}</span>
                        <span className="ladder-price">{money(p.price)}</span>
                        <span className="ladder-meta">
                          {p.pages}, {p.delivery}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
              <figcaption>Flat prices, fixed scope, no surprise invoices.</figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- PROOF: this page, measured, right under the claim ---------- */}
        <section id="proof" className="proof">
          <div className="container proof-grid">
            <div className="proof-live">
              <h2>This page, measured live</h2>
              <VitalsFooter note={false} />
              <p className="proof-note">
                Your browser, this visit. Green means it met our budget, which is tighter than
                Google&rsquo;s.
              </p>
            </div>
            <SpeedCompare />
          </div>
        </section>

        {/* ---------- WHAT WE BUILD ---------- */}
        <section className="services" aria-labelledby="services-head">
          <div className="container">
            <h2 id="services-head" className="visually-hidden">
              What we build
            </h2>
            <ul className="services-list">
              {SERVICES.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- PRICING ---------- */}
        <section id="pricing" className="pricing">
          <div className="container">
            <div className="head-split">
              <h2 data-reveal>Which package is right for you?</h2>
              <p className="lead">
                Web development packages at flat prices, fixed scope. Every package is mobile
                responsive and built to the same speed standard as this page.
              </p>
            </div>

            <div className="packages">
              {PACKAGE_ORDER.map((id) => {
                const p = PACKAGES[id];
                return (
                  <article key={id} id={`package-${id}`} className={`package${p.featured ? " is-featured" : ""}`}>
                    <p className="package-pages">{p.featured ? "Most popular" : p.pages}</p>
                    <h3>{p.name}</h3>
                    <p className="package-price">{money(p.price)}</p>
                    <p className="package-tagline">{p.tagline}</p>
                    <ul className="package-features">
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <SpecDownload id={id} />
                  </article>
                );
              })}
            </div>

            <div className="compare">
              <h3>Side by side</h3>
              <p>
                Everything each package includes, in one place. Need more than fifteen pages or
                something custom? Book a strategy call below and we&rsquo;ll scope it.
              </p>
              <PackageCompare />
            </div>

            <div className="care">
              <div className="care-text">
                <h3>After launch: a care plan</h3>
                <p>
                  Optional, month to month. We host the site, keep it updated and make the small
                  edits, so you don&rsquo;t have to think about it.
                </p>
              </div>
              <ul className="care-plans">
                {CARE_PLANS.map((c) => (
                  <li key={c.id}>
                    <h4>{c.name}</h4>
                    <p className="care-price">
                      {money(c.price)}
                      <span>/mo</span>
                    </p>
                    <p>{c.pitch}</p>
                    <ul>
                      {c.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- WORK ---------- */}
        <section id="work" className="work">
          <div className="container work-grid">
            <a href={WORK.href} target="_blank" rel="noreferrer noopener" className="work-shot">
              <Image
                src={WORK.image}
                alt={WORK.alt}
                width={1600}
                height={1000}
                sizes="(max-width: 960px) 100vw, 800px"
              />
            </a>

            <div className="work-text">
              <h2 data-reveal>Craft, shown plainly</h2>
              <h3>{WORK.name}</h3>
              <p>{WORK.summary}</p>
              <dl className="facts">
                {[
                  ["Sector", WORK.sector],
                  ["Scope", WORK.scope],
                  ["Year", WORK.year],
                  ...WORK.detail,
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <a href={WORK.href} target="_blank" rel="noreferrer noopener" className="text-link">
                Visit {WORK.host}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <ul className="container more-work">
            {MORE_WORK.map((w) => (
              <li key={w.name}>
                <a href={w.href} target="_blank" rel="noreferrer noopener" className="work-shot">
                  <Image
                    src={w.image}
                    alt={w.alt}
                    width={1280}
                    height={796}
                    sizes="(max-width: 960px) 100vw, 640px"
                  />
                </a>
                <h3>{w.name}</h3>
                <p className="more-kind">{w.kind}</p>
                <p>{w.summary}</p>
                <a href={w.href} target="_blank" rel="noreferrer noopener" className="text-link">
                  Visit {w.host}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- FOUNDER ---------- */}
        <section id="about" className="founder">
          <div className="container founder-grid">
            <Image
              src="/douglas-ries.webp"
              alt="Douglas Ries, grinning wide-eyed at the camera in a red cap and red hoodie."
              width={960}
              height={960}
              sizes="(max-width: 960px) 100vw, 480px"
              className="founder-photo"
            />
            <div className="founder-text">
              <h2 data-reveal>Built by Douglas Ries</h2>
              <p className="lead">
                DCO is me. I design it, I build it, and I&rsquo;m the one who answers when you
                email.
              </p>
              <blockquote>
                <p>
                  Mile High Above is my own label. I built its store to the same standard I&rsquo;d
                  build yours, and I live with the result every day.
                </p>
                <footer>
                  Douglas Ries, owner of Mile High Above Everybody. Yes, that&rsquo;s also me.
                </footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* ---------- CREED ---------- */}
        <section className="creed" aria-labelledby="creed-head">
          <div className="container">
            <h2 id="creed-head" className="visually-hidden">
              What you won&rsquo;t get
            </h2>
            <ul className="creed-list">
              {CREED.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- STANDARD ---------- */}
        <section id="standard" className="standard">
          <div className="container">
            <h2 data-reveal className="display-s">A claim you can measure is the only kind worth making</h2>
            <p className="lead standard-lead">
              Google&rsquo;s thresholds are the floor, not the target. We budget roughly 30%
              under each one, so there&rsquo;s headroom for the marketing tag that always
              arrives late. The numbers under the headline are this page, measured live.
            </p>

            <ul className="budgets">
              {BUDGETS.map((b) => (
                <li key={b.metric} className="budget">
                  <span className="budget-metric">
                    {b.metric}, {b.what.toLowerCase()}
                  </span>
                  <span className="budget-value">{b.dco}</span>
                  <span className="budget-bar" aria-hidden="true">
                    <span style={{ inlineSize: `${Math.round(b.share * 100)}%` }} />
                  </span>
                  <span className="budget-google">Google allows {b.google}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- FAQ: native details, no JS ---------- */}
        <section id="faq" className="faq">
          <div className="container faq-grid">
            <h2 data-reveal>Before you ask</h2>
            <div className="faq-list">
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- GET STARTED ---------- */}
        <section id="get-started" className="start">
          {/* Targets for the package buttons. The form reads the hash and
              preselects the package; the browser handles the scroll. */}
          {PACKAGE_ORDER.map((id) => (
            <span key={id} id={`start-${id}`} className="start-anchor" />
          ))}
          <div className="container start-grid">
            <div className="start-text">
              <h2 data-reveal>Take the spec sheet</h2>
              <div className="start-take">
                <p className="lead">
                  What&rsquo;s included, what we need from you, and how the build runs. Download
                  it now, no email needed.
                </p>
                <ul>
                  {PACKAGE_ORDER.map((id) => (
                    <li key={id}>
                      <a href={`/specs/${SPECS[id].file}`} download>
                        {PACKAGES[id].name} (PDF)
                      </a>
                    </li>
                  ))}
                </ul>
                <p>
                  Want a copy by email, or a Zoom call? Use the form.
                </p>
              </div>
              <p className="start-email">
                Rather just email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </div>
            <InterestForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <h2 className="footer-head">This page, measured live</h2>
          <VitalsFooter />
          <div className="colophon">
            <span>DCO, Denver</span>
            <span>Nothing here is decorative</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
