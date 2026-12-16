import { z } from "zod";

/** Options shared by the public form, validation and the admin dashboard. */
export const INTERESTS = [
  "Technology & AI",
  "Startups & Entrepreneurship",
  "Product Development",
  "Design & Innovation",
  "Business & Creative Industries",
] as const;

const trimmed = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, min <= 2 ? `Please enter your ${label}.` : `Please write at least ${min} characters.`)
    .max(max, `Please keep this under ${max} characters.`);

const withProtocol = (value: string) =>
  /^https?:\/\//i.test(value) ? value : `https://${value}`;

export const applicationSchema = z.object({
  fullName: trimmed(2, 120, "full name"),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your contact number.")
    .max(30, "That number looks too long.")
    .refine((v) => /^[+\d][\d\s-]{6,}$/.test(v), "Please enter a valid phone number."),
  occupation: trimmed(2, 1000, "answer"),
  linkedinUrl: z
    .string()
    .trim()
    .max(300, "That link looks too long.")
    .transform((v) => (v === "" ? null : withProtocol(v).replace(/^http:\/\//i, "https://")))
    .refine(
      (v) => v === null || /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/[^\s]+/i.test(v),
      "Please paste a LinkedIn link (linkedin.com/in/…).",
    ),
  interests: z
    .array(z.enum(INTERESTS, "Please choose from the list."), "Pick at least one.")
    .min(1, "Pick at least one."),
  builtBefore: trimmed(2, 1000, "answer"),
  problem: trimmed(20, 1200, "answer"),
  goals: trimmed(20, 1200, "answer"),
  consent: z.literal("on", "Please confirm to continue."),
});

/** FormData → plain object, keeping every ticked interest. */
export const formInput = (fd: FormData) => ({
  ...Object.fromEntries(fd),
  interests: fd.getAll("interests").map(String),
});

export type ApplicationInput = z.input<typeof applicationSchema>;
export type ApplicationFieldErrors = Partial<Record<keyof ApplicationInput, string>>;

/** Collapse Zod issues into one message per field. */
export function fieldErrors(error: z.ZodError): ApplicationFieldErrors {
  const out: ApplicationFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ApplicationInput;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

export const STATUSES = [
  { value: "new", label: "New" },
  { value: "reviewing", label: "Reviewing" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "invited", label: "Invited" },
  { value: "waitlisted", label: "Waitlisted" },
  { value: "declined", label: "Declined" },
] as const;

export type ApplicationStatus = (typeof STATUSES)[number]["value"];

export const isStatus = (v: unknown): v is ApplicationStatus =>
  STATUSES.some((s) => s.value === v);

/** Row shape as stored in Supabase. */
export type ApplicationRow = {
  id: string;
  created_at: string;
  updated_at: string;
  full_name: string;
  email: string;
  phone: string;
  occupation: string;
  linkedin_url: string | null;
  interests: string[];
  built_before: string;
  problem: string;
  goals: string;
  status: ApplicationStatus;
  rating: number | null;
  admin_notes: string | null;
  reviewed_at: string | null;
  reviewed_by: string | null;
};
