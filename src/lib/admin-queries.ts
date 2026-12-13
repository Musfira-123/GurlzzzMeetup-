import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isStatus, type ApplicationRow } from "./application-schema";

export const SORTS = {
  newest: { label: "Newest first", column: "created_at", ascending: false },
  oldest: { label: "Oldest first", column: "created_at", ascending: true },
  rating: { label: "Highest rated", column: "rating", ascending: false },
} as const;

export type SortKey = keyof typeof SORTS;

export type ListFilters = { status?: string; q?: string; sort?: string };

export function normaliseFilters(raw: Record<string, string | string[] | undefined>) {
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const status = one(raw.status);
  const sort = one(raw.sort);
  return {
    status: isStatus(status) ? status : "",
    // Keep search to safe characters for the PostgREST filter syntax.
    q: one(raw.q).replace(/[^\p{L}\p{N}@.\-_' ]/gu, "").trim().slice(0, 80),
    sort: (sort in SORTS ? sort : "newest") as SortKey,
  };
}

export async function listApplications(
  supabase: SupabaseClient,
  filters: ReturnType<typeof normaliseFilters>,
) {
  const sort = SORTS[filters.sort];
  let query = supabase
    .from("applications")
    .select("*")
    .order(sort.column, { ascending: sort.ascending, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(1000);

  if (filters.status) query = query.eq("status", filters.status);
  if (filters.q) {
    const term = `%${filters.q}%`;
    query = query.or(
      `full_name.ilike.${term},email.ilike.${term},occupation.ilike.${term},problem.ilike.${term}`,
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as ApplicationRow[];
}

export async function statusCounts(supabase: SupabaseClient) {
  const { data, error } = await supabase.from("applications").select("status");
  if (error) throw error;
  const counts: Record<string, number> = { all: data.length };
  for (const row of data) counts[row.status] = (counts[row.status] ?? 0) + 1;
  return counts;
}
