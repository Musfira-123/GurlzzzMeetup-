import Link from "next/link";
import { LogOut } from "lucide-react";
import { Wordmark } from "@/components/brand-icons";
import { signOut } from "@/app/admin/actions";

export function AdminBar({ email }: { email?: string }) {
  return (
    <header className="border-b border-sand bg-paper">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/admin" className="flex items-center gap-3">
          <Wordmark className="text-lg" />
          <span className="eyebrow hidden rounded-full border border-sand px-2 py-0.5 text-[0.6rem] text-taupe sm:inline">
            Review desk
          </span>
        </Link>
        <div className="flex items-center gap-4">
          {email ? <span className="hidden text-sm text-taupe md:inline">{email}</span> : null}
          <form action={signOut}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-sand px-4 py-2 text-sm text-umber transition-colors hover:border-cocoa hover:text-cocoa"
            >
              <LogOut className="size-3.5" />
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
