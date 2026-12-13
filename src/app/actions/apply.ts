"use server";

import {
  applicationSchema,
  fieldErrors,
  formInput,
  type ApplicationFieldErrors,
} from "@/lib/application-schema";
import { createPublicClient } from "@/lib/supabase/server";

export type ApplyState =
  | { status: "idle" }
  | { status: "success"; firstName: string }
  | { status: "error"; message: string; errors?: ApplicationFieldErrors };

export async function submitApplication(
  _prev: ApplyState,
  formData: FormData,
): Promise<ApplyState> {
  // Honeypot: real people never see or fill this field.
  if (String(formData.get("company_fax") ?? "") !== "") {
    return { status: "success", firstName: "" };
  }

  const parsed = applicationSchema.safeParse(formInput(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "A few details need your attention.",
      errors: fieldErrors(parsed.error),
    };
  }

  const supabase = createPublicClient();
  if (!supabase) {
    console.error("[apply] Supabase environment variables are missing.");
    return {
      status: "error",
      message: "Applications are temporarily unavailable. Please try again shortly.",
    };
  }

  const d = parsed.data;
  const { error } = await supabase.from("applications").insert({
    full_name: d.fullName,
    email: d.email,
    phone: d.phone,
    occupation: d.occupation,
    linkedin_url: d.linkedinUrl,
    interests: d.interests,
    built_before: d.builtBefore,
    problem: d.problem,
    goals: d.goals,
  });

  if (error) {
    if (error.code === "23505") {
      return {
        status: "error",
        message: "We already have an application from this email address.",
        errors: { email: "An application with this email has already been submitted." },
      };
    }
    console.error("[apply] insert failed", error);
    return {
      status: "error",
      message: "Something went wrong on our side. Please try again in a moment.",
    };
  }

  return { status: "success", firstName: d.fullName.split(/\s+/)[0] ?? "" };
}
