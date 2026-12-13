"use client";

import { useActionState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { signIn, type FormState } from "../actions";

const input =
  "w-full rounded-[3px] border border-sand bg-paper px-4 py-3.5 text-cocoa outline-none transition-colors focus:border-cocoa focus:ring-4 focus:ring-cocoa/5";

export function LoginForm({ initialError }: { initialError?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, {
    error: initialError,
  });

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="email" className="text-sm font-medium text-cocoa">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={`${input} mt-2`} />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-medium text-cocoa">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={`${input} mt-2`}
        />
      </div>
      {state.error ? (
        <p role="alert" className="rounded-[3px] border border-error/30 bg-error/5 px-4 py-3 text-sm text-error">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-3.5 font-medium text-ivory transition-colors hover:bg-espresso disabled:opacity-80"
      >
        {pending ? <LoaderCircle className="size-4 animate-spin" /> : null}
        Sign in
        {!pending ? <ArrowRight className="size-4" /> : null}
      </button>
    </form>
  );
}
