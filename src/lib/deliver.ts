import { siteConfig } from "@/content/site";

/**
 * Shared delivery for website form submissions (project inquiries, talent applications).
 *
 * Configure one or both in your environment:
 *   - Email via Resend:  RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 *   - Webhook (CRM, Zapier, Make, Slack, etc.):  CONTACT_WEBHOOK_URL
 *
 * With nothing configured, submissions are logged in development and rejected in
 * production so they are never silently lost.
 */

export const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 2_500;

export type Json = Record<string, unknown>;

export const json = (body: Json, status = 200) => Response.json(body, { status });

export type Submission = {
  /** Webhook `type` field, e.g. "project_inquiry" */
  type: string;
  /** Email subject line */
  subject: string;
  /** Email heading */
  heading: string;
  /** Reply-To address (the submitter) */
  replyTo: string;
  /** Ordered label/value pairs for the email body */
  fields: [label: string, value: string][];
  /** Fields included in the webhook JSON */
  data: Json;
};

/** Parses the request body, enforcing the size limit. Returns a Response on failure. */
export async function readJson(request: Request): Promise<Json | Response> {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return json({ ok: false, message: "That submission is too large." }, 413);
  }
  try {
    return (await request.json()) as Json;
  } catch {
    return json({ ok: false, message: "We couldn't read that submission." }, 400);
  }
}

/** Honeypot filled, or submitted implausibly fast. Callers should reply with success and not deliver. */
export function looksLikeSpam(payload: Json) {
  const startedAt = typeof payload.startedAt === "number" ? payload.startedAt : 0;
  return (
    (typeof payload.nickname === "string" && payload.nickname.trim() !== "") ||
    (startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS)
  );
}

/** Delivers a validated submission and returns the HTTP response for the client. */
export async function deliver(submission: Submission, label: string): Promise<Response> {
  const deliveries: Promise<void>[] = [];
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_WEBHOOK_URL } = process.env;

  if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
    deliveries.push(sendEmail(submission, { apiKey: RESEND_API_KEY, to: CONTACT_TO_EMAIL, from: CONTACT_FROM_EMAIL }));
  }
  if (CONTACT_WEBHOOK_URL) {
    deliveries.push(sendWebhook(submission, CONTACT_WEBHOOK_URL));
  }

  if (deliveries.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[${label}] No delivery configured — submission received:\n`, submission.data);
      return json({ ok: true });
    }
    console.error(`[${label}] No delivery configured. Set RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL.`);
    return json({ ok: false, message: "This form is temporarily unavailable." }, 503);
  }

  const results = await Promise.allSettled(deliveries);
  results
    .filter((r): r is PromiseRejectedResult => r.status === "rejected")
    .forEach((r) => console.error(`[${label}] Delivery failed:`, r.reason));

  if (results.some((r) => r.status === "fulfilled")) {
    return json({ ok: true });
  }
  return json({ ok: false, message: "We couldn't send your submission just now." }, 502);
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendEmail(
  { subject, heading, replyTo, fields }: Submission,
  { apiKey, to, from }: { apiKey: string; to: string; from?: string },
) {
  const text = fields.map(([label, value]) => `${label}: ${value || "—"}`).join("\n\n");
  const html = `
    <h2 style="font-family:sans-serif;margin:0 0 16px">${escapeHtml(heading)}</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${fields
        .map(
          ([label, value]) => `<tr>
            <td style="padding:6px 16px 6px 0;color:#626e80;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>
            <td style="padding:6px 0;color:#172033;white-space:pre-wrap">${escapeHtml(value || "—")}</td>
          </tr>`,
        )
        .join("")}
    </table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: from ?? `${siteConfig.name} Website <onboarding@resend.dev>`,
      to: to.split(",").map((s) => s.trim()),
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
}

async function sendWebhook({ type, data }: Submission, url: string) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, submittedAt: new Date().toISOString(), ...data }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}
