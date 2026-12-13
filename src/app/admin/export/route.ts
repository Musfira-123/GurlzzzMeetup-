import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { listApplications, normaliseFilters } from "@/lib/admin-queries";

const columns = [
  ["Submitted", (r) => r.created_at],
  ["Status", (r) => r.status],
  ["Rating", (r) => r.rating ?? ""],
  ["Full name", (r) => r.full_name],
  ["Email", (r) => r.email],
  ["Phone", (r) => r.phone ?? ""],
  ["LinkedIn", (r) => r.linkedin_url ?? ""],
  ["Currently does", (r) => r.occupation],
  ["Interests", (r) => r.interests.join("; ")],
  ["Built before", (r) => r.built_before],
  ["Problem to solve", (r) => r.problem],
  ["Wants to gain", (r) => r.goals],
  ["Notes", (r) => r.admin_notes ?? ""],
] as const satisfies ReadonlyArray<
  readonly [string, (r: Awaited<ReturnType<typeof listApplications>>[number]) => string | number]
>;

function cell(value: string | number) {
  let s = String(value);
  // Neutralise spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  const { supabase } = await requireAdmin();
  const filters = normaliseFilters(Object.fromEntries(request.nextUrl.searchParams));
  const rows = await listApplications(supabase, filters);

  const csv = [
    columns.map(([h]) => cell(h)).join(","),
    ...rows.map((r) => columns.map(([, get]) => cell(get(r))).join(",")),
  ].join("\r\n");

  const date = new Date().toISOString().slice(0, 10);
  return new Response(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="applications-${filters.status || "all"}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
