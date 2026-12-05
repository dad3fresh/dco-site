"use client";

import { useEffect, useState } from "react";
import {
  BOOKING_URL,
  CALLS,
  CONTACT_EMAIL,
  PACKAGES,
  PACKAGE_ORDER,
  SPECS,
  money,
  type CallId,
  type PackageId,
} from "@/lib/pricing";

const label =
  "font-mono text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-faint";
const input =
  "w-full border-[3px] border-ink bg-panel px-3 py-2.5 font-mono text-[0.82rem] text-ink placeholder:text-faint";

function Choice({
  checked,
  onSelect,
  name,
  value,
  title,
  meta,
  note,
}: {
  checked: boolean;
  onSelect: () => void;
  name: string;
  value: string;
  title: string;
  meta: string;
  note?: string;
}) {
  return (
    <label
      className={`flex cursor-pointer flex-col gap-1 border-[3px] border-ink p-3 transition-colors ${
        checked ? "bg-blue text-[var(--on-blue)]" : "bg-panel hover:bg-flame hover:text-[var(--on-flame)]"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <span className="flex items-baseline justify-between gap-3">
        <span className="font-display text-sm font-black uppercase tracking-[-0.02em]">
          {title}
        </span>
        <span className="font-display text-lg font-black tabular-nums">{meta}</span>
      </span>
      {note && <span className="text-[0.72rem] leading-snug opacity-80">{note}</span>}
    </label>
  );
}

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "done"; emailed: boolean; email: string; pkg: PackageId; call: CallId }
  | { state: "error"; message: string };

export default function InterestForm() {
  const [pkg, setPkg] = useState<PackageId>("growth");
  const [call, setCall] = useState<CallId>("none");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  // Package buttons link to #start-<id>: preselect that package.
  useEffect(() => {
    const read = () => {
      const m = location.hash.match(/^#start-(\w+)$/);
      if (m && m[1] in PACKAGES) setPkg(m[1] as PackageId);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fd), package: pkg, call }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus({ state: "done", emailed: json.emailed, email, pkg, call });
    } catch (err) {
      setStatus({
        state: "error",
        message: err instanceof Error ? err.message : "Something went wrong.",
      });
    }
  }

  if (status.state === "done") {
    const p = PACKAGES[status.pkg];
    const c = status.call === "none" ? null : CALLS[status.call];
    return (
      <div role="status" className="brut flex flex-col gap-4 bg-panel p-6 text-ink">
        <span className="brut-flat w-fit bg-acid px-2 py-0.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-[var(--on-acid)]">
          Got it
        </span>
        <h3 className="font-display text-2xl font-black uppercase tracking-[-0.03em]">
          {status.emailed
            ? `Your ${p.name} spec sheet is on its way`
            : `Here's your ${p.name} spec sheet`}
        </h3>
        <p className="max-w-[56ch] text-sm leading-relaxed text-mute">
          {status.emailed
            ? `We've sent it to ${status.email}. Check your spam folder if it isn't there in a few minutes. You can also grab it right now:`
            : "Download it below. We have your details and will be in touch."}
        </p>
        <a
          href={`/specs/${SPECS[p.id].file}`}
          download
          className="brut press w-fit bg-blue px-5 py-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--on-blue)]"
        >
          Download the PDF
        </a>
        {c && (
          <p className="border-t-[3px] border-ink pt-4 text-sm leading-relaxed text-mute">
            {BOOKING_URL ? (
              <>
                Pick a time for your {c.name.toLowerCase()}:{" "}
                <a href={BOOKING_URL} target="_blank" rel="noreferrer noopener" className="font-semibold text-blue underline">
                  open the calendar ↗
                </a>
              </>
            ) : (
              <>
                You asked for a {c.minutes}-minute {c.name.toLowerCase()}. We&rsquo;ll email you
                to pick a time on Zoom.
              </>
            )}
          </p>
        )}
      </div>
    );
  }

  const sending = status.state === "sending";

  return (
    <form onSubmit={submit} className="brut relative flex flex-col gap-5 bg-panel p-5 text-ink sm:p-6">
      <fieldset className="flex flex-col gap-2">
        <legend className={`${label} mb-2`}>1 · Which package?</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {PACKAGE_ORDER.map((id) => (
            <Choice
              key={id}
              name="package"
              value={id}
              checked={pkg === id}
              onSelect={() => setPkg(id)}
              title={PACKAGES[id].name}
              meta={money(PACKAGES[id].price)}
            />
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={label}>2 · Your name</span>
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="flex flex-col gap-2">
          <span className={label}>Email, where the spec sheet goes</span>
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        <label className="flex flex-col gap-2 sm:col-span-2">
          <span className={label}>Business (optional)</span>
          <input name="business" autoComplete="organization" className={input} />
        </label>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className={`${label} mb-2`}>3 · Want a Zoom call too?</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          <Choice
            name="call"
            value="none"
            checked={call === "none"}
            onSelect={() => setCall("none")}
            title="Just the PDF"
            meta=""
            note="Read it first, reply when ready."
          />
          {(Object.keys(CALLS) as Exclude<CallId, "none">[]).map((id) => {
            const c = CALLS[id];
            return (
              <Choice
                key={id}
                name="call"
                value={id}
                checked={call === id}
                onSelect={() => setCall(id)}
                title={`${c.name} · ${c.minutes}m`}
                meta={c.price ? money(c.price) : "Free"}
                note={c.pitch}
              />
            );
          })}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className={label}>Anything we should know? (optional)</span>
        <textarea name="message" rows={3} className={input} />
      </label>

      {/* Honeypot. Hidden from people and screen readers; bots fill it in. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-px opacity-0"
      />

      {status.state === "error" && (
        <p role="alert" className="brut-sm bg-flame px-3 py-2.5 font-mono text-[0.72rem] text-[var(--on-flame)]">
          {status.message} You can also email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="brut press w-fit cursor-pointer bg-blue px-6 py-3.5 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-[var(--on-blue)] disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? "Sending…" : "Send me the spec sheet"}
      </button>
    </form>
  );
}
