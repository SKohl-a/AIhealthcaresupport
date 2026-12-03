import { validateTalent, type TalentInput } from "@/lib/talent-schema";
import { deliver, json, looksLikeSpam, readJson } from "@/lib/deliver";

/** POST /api/talent — Talent Network applications. Delivery is configured in `src/lib/deliver.ts`. */

const fields: [keyof TalentInput, string][] = [
  ["name", "Name"],
  ["email", "Email"],
  ["location", "Location"],
  ["track", "Track"],
  ["experience", "Experience"],
  ["availability", "Availability"],
  ["profileUrl", "LinkedIn / portfolio"],
  ["about", "About"],
];

export async function POST(request: Request) {
  const payload = await readJson(request);
  if (payload instanceof Response) return payload;

  // Respond with success so bots get no signal, but don't deliver.
  if (looksLikeSpam(payload)) return json({ ok: true });

  const { data, errors } = validateTalent(payload);
  if (!data) {
    return json({ ok: false, errors, message: "Please fix the highlighted fields." }, 400);
  }

  return deliver(
    {
      type: "talent_application",
      subject: `Talent Network application — ${data.name} (${data.track})`,
      heading: "New Talent Network application",
      replyTo: data.email,
      fields: fields.map(([key, label]) => [label, data[key]]),
      data,
    },
    "talent",
  );
}
