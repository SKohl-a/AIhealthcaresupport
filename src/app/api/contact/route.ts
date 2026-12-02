import { validateContact, type ContactInput } from "@/lib/contact-schema";
import { siteConfig } from "@/content/site";

/**
 * POST /api/contact
 *
 * Delivery (configure one or both in your environment):
 *   - Email via Resend:  RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 *   - Webhook (CRM, Zapier, Make, Slack, etc.):  CONTACT_WEBHOOK_URL
 *
 * With nothing configured, submissions are logged to the server console in
 * development and rejected in production so inquiries are never silently lost.
 */

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 2_500;

type Json = Record<string, unknown>;

const json = (body: Json, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return json({ ok: false, message: "That submission is too large." }, 413);
  }

  let payload: Json;
  try {
    payload = (await request.json()) as Json;
  } catch {
    return json({ ok: false, message: "We couldn't read that submission." }, 400);
  }

  // Spam checks: honeypot filled, or submitted implausibly fast.
  // Respond with success so bots get no signal, but don't deliver.
  const startedAt = typeof payload.startedAt === "number" ? payload.startedAt : 0;
  if (
    (typeof payload.nickname === "string" && payload.nickname.trim() !== "") ||
    (startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS)
  ) {
    return json({ ok: true });
  }

  const { data, errors } = validateContact(payload);
  if (!data) {
    return json({ ok: false, errors, message: "Please fix the highlighted fields." }, 400);
  }

  const deliveries: Promise<void>[] = [];
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_WEBHOOK_URL } = process.env;

  if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
    deliveries.push(sendEmail(data, { apiKey: RESEND_API_KEY, to: CONTACT_TO_EMAIL, from: CONTACT_FROM_EMAIL }));
  }
  if (CONTACT_WEBHOOK_URL) {
    deliveries.push(sendWebhook(data, CONTACT_WEBHOOK_URL));
  }

  if (deliveries.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] No delivery configured — inquiry received:\n", data);
      return json({ ok: true });
    }
    console.error("[contact] No delivery configured. Set RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL.");
    return json({ ok: false, message: "Our inquiry form is temporarily unavailable." }, 503);
  }

  const results = await Promise.allSettled(deliveries);
  results
    .filter((r): r is PromiseRejectedResult => r.status === "rejected")
    .forEach((r) => console.error("[contact] Delivery failed:", r.reason));

  if (results.some((r) => r.status === "fulfilled")) {
    return json({ ok: true });
  }
  return json({ ok: false, message: "We couldn't send your inquiry just now." }, 502);
}

// ── Delivery helpers ─────────────────────────────────────────────────────

const labels: Record<keyof ContactInput, string> = {
  name: "Name",
  email: "Work email",
  company: "Company",
  website: "Website",
  organizationType: "Organization type",
  projectType: "Needs help with",
  budget: "Estimated budget",
  timeline: "Preferred timeline",
  description: "Project description",
};

const order: (keyof ContactInput)[] = [
  "name",
  "email",
  "company",
  "website",
  "organizationType",
  "projectType",
  "budget",
  "timeline",
  "description",
];

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendEmail(
  data: ContactInput,
  { apiKey, to, from }: { apiKey: string; to: string; from?: string },
) {
  const text = order.map((k) => `${labels[k]}: ${data[k] || "—"}`).join("\n\n");
  const html = `
    <h2 style="font-family:sans-serif;margin:0 0 16px">New project inquiry</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${order
        .map(
          (k) => `<tr>
            <td style="padding:6px 16px 6px 0;color:#626e80;vertical-align:top;white-space:nowrap">${labels[k]}</td>
            <td style="padding:6px 0;color:#172033;white-space:pre-wrap">${escapeHtml(data[k] || "—")}</td>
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
      reply_to: data.email,
      subject: `New project inquiry — ${data.company} (${data.projectType})`,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
}

async function sendWebhook(data: ContactInput, url: string) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "project_inquiry", submittedAt: new Date().toISOString(), ...data }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}
