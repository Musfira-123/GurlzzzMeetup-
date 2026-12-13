import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Download, Search } from "lucide-react";
import { AdminBar } from "@/components/admin/admin-bar";
import { formatDate, Stars, StatusBadge } from "@/components/admin/status-badge";
import { requireAdmin } from "@/lib/admin";
import { listApplications, normaliseFilters, SORTS, statusCounts } from "@/lib/admin-queries";
import { STATUSES } from "@/lib/application-schema";
import { site } from "@/lib/site";

export const metadata = { title: "Applications" };

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  const { supabase, email } = await requireAdmin();
  const filters = normaliseFilters(await searchParams);
  const [rows, counts] = await Promise.all([
    listApplications(supabase, filters),
    statusCounts(supabase),
  ]);

  const href = (patch: Partial<typeof filters>) => {
    const next = { ...filters, ...patch };
    const p = new URLSearchParams();
    if (next.status) p.set("status", next.status);
    if (next.q) p.set("q", next.q);
    if (next.sort !== "newest") p.set("sort", next.sort);
    const s = p.toString();
    return s ? `/admin?${s}` : "/admin";
  };

  const exportHref = `/admin/export${href({}).replace("/admin", "")}`;
  const invited = counts.invited ?? 0;

  const stats = [
    { label: "Applications", value: counts.all ?? 0 },
    { label: "Awaiting review", value: (counts.new ?? 0) + (counts.reviewing ?? 0) },
    { label: "Shortlisted", value: counts.shortlisted ?? 0 },
    { label: "Invited", value: `${invited}`, suffix: ` / ${site.seats} seats` },
  ];

  return (
    <>
      <AdminBar email={email} />
      <main className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-taupe">Applications</p>
            <h1 className="mt-2 font-serif text-5xl text-cocoa">Review desk</h1>
          </div>
          <a
            href={exportHref}
            className="inline-flex items-center gap-2 rounded-full border border-sand bg-paper px-4 py-2.5 text-sm text-umber transition-colors hover:border-cocoa hover:text-cocoa"
          >
            <Download className="size-4" /> Export CSV
          </a>
        </div>

        <dl className="mt-10 grid grid-cols-2 border-y border-cocoa/70 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-6 ${i % 2 ? "border-l border-sand pl-6" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i > 1 ? "border-t border-sand lg:border-t-0" : ""}`}>
              <dt className="text-sm text-taupe">{s.label}</dt>
              <dd className="mt-1 font-serif text-4xl text-cocoa">
                {s.value}
                {s.suffix ? <span className="text-lg text-taupe">{s.suffix}</span> : null}
              </dd>
            </div>
          ))}
        </dl>

        {/* Filters */}
        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Filter by status" className="-mx-1 flex gap-1 overflow-x-auto pb-1">
            {[{ value: "", label: "All" }, ...STATUSES].map((s) => {
              const active = filters.status === s.value;
              const n = s.value ? (counts[s.value] ?? 0) : (counts.all ?? 0);
              return (
                <Link
                  key={s.value || "all"}
                  href={href({ status: s.value })}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                    active ? "bg-cocoa text-ivory" : "text-umber hover:bg-linen"
                  }`}
                >
                  {s.label}
                  <span className={`tabular-nums text-xs ${active ? "text-sand" : "text-taupe"}`}>{n}</span>
                </Link>
              );
            })}
          </nav>

          <form action="/admin" className="flex gap-2">
            {filters.status ? <input type="hidden" name="status" value={filters.status} /> : null}
            <label className="relative flex-1 lg:w-72 lg:flex-none">
              <span className="sr-only">Search</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-taupe" />
              <input
                name="q"
                defaultValue={filters.q}
                placeholder="Search name, email, idea…"
                className="w-full rounded-full border border-sand bg-paper py-2.5 pr-4 pl-10 text-sm text-cocoa outline-none focus:border-cocoa"
              />
            </label>
            <select
              name="sort"
              defaultValue={filters.sort}
              aria-label="Sort"
              className="rounded-full border border-sand bg-paper px-4 py-2.5 text-sm text-umber outline-none focus:border-cocoa"
            >
              {Object.entries(SORTS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
            <button type="submit" className="rounded-full bg-cocoa px-5 py-2.5 text-sm text-ivory hover:bg-espresso">
              Apply
            </button>
          </form>
        </div>

        {/* Results */}
        {rows.length === 0 ? (
          <div className="mt-8 rounded-[4px] border border-dashed border-stone/60 px-6 py-20 text-center">
            <p className="font-serif text-3xl text-cocoa">No applications here yet.</p>
            <p className="mt-2 text-taupe">
              {filters.q || filters.status ? "Try a different filter or search." : "Share the site on LinkedIn to start receiving them."}
            </p>
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-[4px] border border-sand bg-paper">
            <table className="w-full text-left text-sm">
              <thead className="hidden border-b border-sand bg-linen/60 text-xs text-taupe md:table-header-group">
                <tr>
                  <th className="px-5 py-3 font-medium">Applicant</th>
                  <th className="px-5 py-3 font-medium">Interests</th>
                  <th className="hidden px-5 py-3 font-medium lg:table-cell">Problem to solve</th>
                  <th className="hidden px-5 py-3 font-medium xl:table-cell">Submitted</th>
                  <th className="px-5 py-3 font-medium">Rating</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand/80">
                {rows.map((r) => (
                  <tr key={r.id} className="group relative grid grid-cols-2 gap-x-4 gap-y-2 px-5 py-4 transition-colors hover:bg-linen/50 md:table-row md:p-0">
                    <td className="col-span-2 md:px-5 md:py-4">
                      <Link href={`/admin/applications/${r.id}`} className="font-medium text-cocoa after:absolute after:inset-0">
                        {r.full_name}
                      </Link>
                      <p className="mt-0.5 text-xs text-taupe">{r.occupation}</p>
                    </td>
                    <td className="col-span-2 text-umber md:px-5 md:py-4">{r.interests.join(", ")}</td>
                    <td className="hidden max-w-xs text-umber md:px-5 md:py-4 lg:table-cell">
                      <p className="line-clamp-2">{r.problem}</p>
                    </td>
                    <td className="hidden text-umber md:px-5 md:py-4 xl:table-cell">{formatDate(r.created_at)}</td>
                    <td className="md:px-5 md:py-4"><Stars value={r.rating} /></td>
                    <td className="md:px-5 md:py-4">
                      <span className="flex items-center justify-between gap-2">
                        <StatusBadge status={r.status} />
                        <ArrowUpRight className="size-4 text-stone opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-4 text-xs text-taupe">
          Showing {rows.length} {rows.length === 1 ? "application" : "applications"}.
        </p>
      </main>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <>
      <div className="h-[69px] border-b border-sand bg-paper" />
      <main className="mx-auto max-w-[1400px] animate-pulse px-5 py-14 sm:px-8">
        <div className="h-4 w-40 rounded bg-sand/60" />
        <div className="mt-4 h-12 w-72 rounded bg-sand/60" />
        <div className="mt-10 h-28 rounded bg-sand/40" />
        <div className="mt-10 h-96 rounded bg-sand/30" />
      </main>
    </>
  );
}
