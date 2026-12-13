import { Suspense } from "react";
import { Lock } from "lucide-react";
import { Wordmark } from "@/components/brand-icons";
import { LoginForm } from "./login-form";

export const metadata = { title: "Sign in" };

async function Form({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const { error } = await searchParams;
  return (
    <LoginForm
      initialError={error === "not-admin" ? "This account does not have admin access." : undefined}
    />
  );
}

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center">
          <Wordmark className="text-3xl" />
          <p className="eyebrow mt-6 flex items-center gap-2 text-taupe">
            <Lock className="size-3" /> Organisers only
          </p>
          <h1 className="mt-3 font-serif text-4xl text-cocoa">Review desk</h1>
        </div>
        <div className="mt-10 rounded-[4px] border border-sand bg-paper p-7">
          <Suspense fallback={<div className="h-[17rem]" />}>
            <Form searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
