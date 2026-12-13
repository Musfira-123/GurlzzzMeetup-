import "server-only";
import { redirect } from "next/navigation";
import { createSessionClient } from "./supabase/server";

/**
 * Ensures the request comes from a signed-in admin. Redirects to the login
 * page otherwise. Returns a Supabase client scoped to that admin.
 */
export async function requireAdmin() {
  const supabase = await createSessionClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims.sub;
  if (!userId) redirect("/admin/login");

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) redirect("/admin/login?error=not-admin");

  return { supabase, userId, email: (claims.claims.email as string | undefined) ?? "" };
}
