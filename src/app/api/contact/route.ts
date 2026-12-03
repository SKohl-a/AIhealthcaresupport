import { validateContact, type ContactInput } from "@/lib/contact-schema";
import { deliver, json, looksLikeSpam, readJson } from "@/lib/deliver";

/** POST /api/contact — project inquiries. Delivery is configured in `src/lib/deliver.ts`. */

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

export async function POST(request: Request) {
  const payload = await readJson(request);
  if (payload instanceof Response) return payload;

  // Respond with success so bots get no signal, but don't deliver.
  if (looksLikeSpam(payload)) return json({ ok: true });

  const { data, errors } = validateContact(payload);
  if (!data) {
    return json({ ok: false, errors, message: "Please fix the highlighted fields." }, 400);
  }

  return deliver(
    {
      type: "project_inquiry",
      subject: `New project inquiry — ${data.company} (${data.projectType})`,
      heading: "New project inquiry",
      replyTo: data.email,
      fields: order.map((k) => [labels[k], data[k]]),
      data,
    },
    "contact",
  );
}
