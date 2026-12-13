"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
import { isStatus } from "@/lib/application-schema";
import { createSessionClient } from "@/lib/supabase/server";

export type FormState = { ok?: boolean; error?: string; savedAt?: number };

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Please enter your email and password." };

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Those details don't match an admin account." };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { error: "This account does not have admin access." };
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

const reviewSchema = z.object({
  id: z.uuid(),
  status: z.string().refine(isStatus, "Invalid status"),
  rating: z
    .string()
    .optional()
    .transform((v) => (v ? Number(v) : null))
    .pipe(z.number().int().min(1).max(5).nullable()),
  notes: z
    .string()
    .max(5000)
    .optional()
    .transform((v) => (v?.trim() ? v.trim() : null)),
});

export async function updateApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase, userId } = await requireAdmin();
  const parsed = reviewSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Please check the review fields and try again." };

  const { id, status, rating, notes } = parsed.data;
  const { error } = await supabase
    .from("applications")
    .update({
      status,
      rating,
      admin_notes: notes,
      reviewed_at: new Date().toISOString(),
      reviewed_by: userId,
    })
    .eq("id", id);

  if (error) {
    console.error("[admin] update failed", error);
    return { error: "Could not save. Please try again." };
  }

  revalidatePath("/admin");
  revalidatePath(`/admin/applications/${id}`);
  return { ok: true, savedAt: Date.now() };
}

export async function deleteApplication(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!z.uuid().safeParse(id).success) return;
  const { error } = await supabase.from("applications").delete().eq("id", id);
  if (error) console.error("[admin] delete failed", error);
  revalidatePath("/admin");
  redirect("/admin");
}
