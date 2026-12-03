import { z } from "zod";
import { availabilityOptions, experienceOptions, talentTrackOptions } from "@/content/company";

/** Shared by the talent application form (client-side validation) and /api/talent (server-side). */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

const oneOf = (options: readonly string[], message: string) =>
  z.string().refine((v) => options.includes(v), message);

export const talentSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120, "Please shorten your name."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email.")
    .max(254, "Please use a shorter email address.")
    .refine((v) => EMAIL_RE.test(v), "Please enter a valid email address."),
  location: z.string().trim().min(1, "Please enter your city and state or country.").max(120),
  track: oneOf(talentTrackOptions, "Please select a track."),
  experience: oneOf(experienceOptions, "Please select your years of experience."),
  availability: oneOf(availabilityOptions, "Please select your availability."),
  profileUrl: z
    .string()
    .trim()
    .max(300)
    .refine((v) => v === "" || URL_RE.test(v), "Please enter a valid link, like linkedin.com/in/you."),
  about: z
    .string()
    .trim()
    .min(50, "Please add a little more detail (at least 50 characters).")
    .max(4000, "Please keep this under 4,000 characters."),
});

export type TalentInput = z.infer<typeof talentSchema>;
export type TalentField = keyof TalentInput;
export type TalentErrors = Partial<Record<TalentField, string>>;

export const talentFields = Object.keys(talentSchema.shape) as TalentField[];

/** Returns the first error message per field, or null when valid. */
export function validateTalent(values: Record<string, unknown>): {
  data: TalentInput | null;
  errors: TalentErrors;
} {
  const result = talentSchema.safeParse(values);
  if (result.success) return { data: result.data, errors: {} };

  const errors: TalentErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as TalentField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { data: null, errors };
}
