import { z } from "zod";
import { budgetRanges, organizationTypes, projectTypes, timelines } from "@/content/contact";

/** Shared by the contact form (client-side validation) and /api/contact (server-side). */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEBSITE_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

const oneOf = (options: readonly string[], message: string) =>
  z.string().refine((v) => options.includes(v), message);

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120, "Please shorten your name."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your work email.")
    .max(254, "Please use a shorter email address.")
    .refine((v) => EMAIL_RE.test(v), "Please enter a valid email address."),
  company: z.string().trim().min(1, "Please enter your company or organization.").max(160),
  website: z
    .string()
    .trim()
    .max(300)
    .refine((v) => v === "" || WEBSITE_RE.test(v), "Please enter a valid website, like example.com."),
  organizationType: oneOf(organizationTypes, "Please select your organization type."),
  projectType: oneOf(projectTypes, "Please select what you need help with."),
  description: z
    .string()
    .trim()
    .min(20, "Please add a little more detail (at least 20 characters).")
    .max(5000, "Please keep your description under 5,000 characters."),
  budget: oneOf(budgetRanges, "Please select an estimated budget."),
  timeline: oneOf(timelines, "Please select a preferred timeline."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactFields = Object.keys(contactSchema.shape) as ContactField[];

/** Returns the first error message per field, or null when valid. */
export function validateContact(values: Record<string, unknown>): {
  data: ContactInput | null;
  errors: ContactErrors;
} {
  const result = contactSchema.safeParse(values);
  if (result.success) return { data: result.data, errors: {} };

  const errors: ContactErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { data: null, errors };
}
