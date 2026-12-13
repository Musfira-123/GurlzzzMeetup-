import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { AdminBar } from "@/components/admin/admin-bar";
import { LinkedInIcon } from "@/components/brand-icons";
import { formatDate, StatusBadge } from "@/components/admin/status-badge";
import { requireAdmin } from "@/lib/admin";
import { type ApplicationRow } from "@/lib/application-schema";
import { ReviewPanel } from "./review-panel";

export const metadata = { title: "Application" };

export default function ApplicationPage({ params }: PageProps<"/admin/applications/[id]">) {
  return (
    <Suspense fallback={<div className="h-dvh animate-pulse bg-ivory" />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: PageProps<"/admin/applications/[id]">["params"] }) {
  const { id } = await params;
  const { supabase, email } = await requireAdmin();

  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from("applications").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const a = data as ApplicationRow;

  const whatsapp = a.phone ? `https://wa.me/${a.phone.replace(/[^\d]/g, "").replace(/^0/, "92")}` : null;

  return (
    <>
      <AdminBar email={email} />
      <main className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 sm:py-14">
        <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-taupe transition-colors hover:text-cocoa">
          <ArrowLeft className="size-4" /> All applications
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={a.status} />
              <span className="text-sm text-taupe">Applied {formatDate(a.created_at)}</span>
            </div>
            <h1 className="mt-4 font-serif text-5xl text-cocoa sm:text-6xl">{a.full_name}</h1>
            <p className="mt-3 text-lg text-umber">{a.occupation}</p>

            <div className="mt-7 flex flex-wrap gap-2">
              {a.linkedin_url ? (
                <Action href={a.linkedin_url} icon={<LinkedInIcon className="size-3.5" />}>LinkedIn profile</Action>
              ) : null}
              <Action href={`mailto:${a.email}`} icon={<Mail className="size-3.5" />}>{a.email}</Action>
              {whatsapp ? (
                <Action href={whatsapp} icon={<MessageCircle className="size-3.5" />}>{a.phone}</Action>
              ) : null}
            </div>

            <section className="mt-10 border-y border-cocoa/70 py-5">
              <h2 className="text-xs text-taupe">Interested in</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {a.interests.map((i) => (
                  <li key={i} className="rounded-full border border-sand bg-paper px-3 py-1 text-sm text-cocoa">
                    {i}
                  </li>
                ))}
              </ul>
            </section>

            <Block title="Built anything before?">{a.built_before}</Block>
            <Block title="Problem in Pakistan they'd love to solve">{a.problem}</Block>
            <Block title="What they want to gain">{a.goals}</Block>

            {a.reviewed_at ? (
              <p className="mt-10 text-xs text-taupe">Last reviewed {formatDate(a.reviewed_at)}</p>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-8">
              <ReviewPanel key={a.updated_at} id={a.id} status={a.status} rating={a.rating} notes={a.admin_notes} />
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}

function Action({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-2 rounded-full border border-sand bg-paper px-3.5 py-2 text-sm text-umber transition-colors hover:border-cocoa hover:text-cocoa"
    >
      {icon}
      <span className="max-w-[16rem] truncate">{children}</span>
      {external ? <ArrowUpRight className="size-3.5 text-taupe" /> : null}
    </a>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="eyebrow text-walnut">{title}</h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed whitespace-pre-line text-umber">{children}</p>
    </section>
  );
}
