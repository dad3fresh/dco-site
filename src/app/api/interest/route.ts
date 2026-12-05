import { readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  CALLS,
  CONTACT_EMAIL,
  PACKAGES,
  SPECS,
  money,
  type CallId,
  type PackageId,
} from "@/lib/pricing";

/*
 * Someone asked for a spec sheet. Two emails go out via Resend:
 *   1. To them — the PDF attached, plus the Zoom call options.
 *   2. To us — the lead, with reply-to set to them.
 *
 * Env (Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY  required to send anything
 *   LEADS_FROM      sender on a domain verified in Resend,
 *                   e.g. "DCO <hello@douglas-code.com>"
 *   LEADS_TO        where lead alerts go (defaults to CONTACT_EMAIL)
 *
 * Without a key the lead is logged and the form still hands the visitor the
 * PDF on screen, so nobody leaves empty-handed. The lead itself only lives in
 * the function logs until the key is set.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

async function send(key: string, body: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  // Honeypot: a field people can't see. Bots fill it; pretend it worked.
  if (clean(data.website, 200)) return Response.json({ ok: true, emailed: true });

  const name = clean(data.name, 100);
  const email = clean(data.email, 200);
  const business = clean(data.business, 150);
  const message = clean(data.message, 2000);
  const pkgId = clean(data.package, 20) as PackageId;
  const callId = (clean(data.call, 20) || "none") as CallId;

  const pkg = PACKAGES[pkgId];
  if (!name || !EMAIL_RE.test(email) || !pkg || !["none", "intro", "strategy"].includes(callId)) {
    return Response.json({ error: "Please fill in your name, a valid email and a package." }, { status: 422 });
  }

  const spec = SPECS[pkg.id];
  const origin = new URL(request.url).origin;
  const pdfUrl = `${origin}/specs/${spec.file}`;
  const call = callId === "none" ? null : CALLS[callId];
  const callLine = call
    ? `${call.name} (${call.minutes} min, ${call.price ? money(call.price) : "free"})`
    : "No call requested";

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log("[lead] RESEND_API_KEY not set — lead not emailed", {
      name, email, business, package: pkg.name, call: callLine, message,
    });
    return Response.json({ ok: true, emailed: false });
  }

  const from = process.env.LEADS_FROM ?? `DCO <${CONTACT_EMAIL}>`;
  const to = process.env.LEADS_TO ?? CONTACT_EMAIL;

  let attachment: { filename: string; content: string } | null = null;
  try {
    const buf = await readFile(join(process.cwd(), "public/specs", spec.file));
    attachment = { filename: spec.file, content: buf.toString("base64") };
  } catch {
    // Fall back to the link in the body.
  }

  const callHtml = call
    ? `<p>You asked for a <strong>${esc(callLine)}</strong>. We'll email you shortly to pick a time on Zoom.${
        call.price ? ` It's credited in full toward any package booked within 30 days.` : ""
      }</p>`
    : `<p>Want to talk it through first? Reply and ask for a free 15-minute intro call, or a 45-minute strategy session (${money(CALLS.strategy.price)}, credited toward your package).</p>`;

  try {
    await send(key, {
      from,
      to: [email],
      reply_to: to,
      subject: `Your ${pkg.name} spec sheet — DCO`,
      html: `<div style="font-family:ui-monospace,Menlo,monospace;font-size:14px;line-height:1.6;color:#0a0a0a">
<p>Hi ${esc(name.split(" ")[0])},</p>
<p>Thanks for your interest in <strong>${esc(pkg.name)}</strong> (${money(pkg.price)}, ${esc(pkg.pages)}, ${esc(pkg.delivery)} delivery). The full spec sheet is attached: what's included, what we'll need from you, and how the build runs.</p>
<p><a href="${pdfUrl}">Open the spec sheet online</a></p>
${callHtml}
<p>Ready to start? Just reply to this email.</p>
<p>— DCO</p>
</div>`,
      ...(attachment ? { attachments: [attachment] } : {}),
    });

    await send(key, {
      from,
      to: [to],
      reply_to: email,
      subject: `New lead: ${pkg.name}${call ? ` + ${call.name}` : ""} — ${name}`,
      html: `<div style="font-family:ui-monospace,Menlo,monospace;font-size:14px;line-height:1.6">
<table cellpadding="4">
<tr><td><b>Name</b></td><td>${esc(name)}</td></tr>
<tr><td><b>Email</b></td><td>${esc(email)}</td></tr>
<tr><td><b>Business</b></td><td>${esc(business) || "—"}</td></tr>
<tr><td><b>Package</b></td><td>${esc(pkg.name)} (${money(pkg.price)})</td></tr>
<tr><td><b>Zoom call</b></td><td>${esc(callLine)}</td></tr>
</table>
<p><b>Message</b><br>${esc(message).replace(/\n/g, "<br>") || "—"}</p>
<p>Spec sheet sent automatically. Reply to this email to answer them directly.</p>
</div>`,
    });
  } catch (err) {
    console.error("[lead] email failed", err, { name, email, package: pkg.name, call: callLine });
    return Response.json({ ok: true, emailed: false });
  }

  return Response.json({ ok: true, emailed: true });
}
