"use client";

import { useActionState, useState } from "react";
import { Check, LoaderCircle, Trash2 } from "lucide-react";
import { deleteApplication, updateApplication, type FormState } from "@/app/admin/actions";
import { STATUSES, type ApplicationStatus } from "@/lib/application-schema";

type Props = {
  id: string;
  status: ApplicationStatus;
  rating: number | null;
  notes: string | null;
};

export function ReviewPanel({ id, status, rating, notes }: Props) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateApplication, {});
  const [currentRating, setRating] = useState<number | null>(rating);
  const [dirty, setDirty] = useState(false);

  return (
    <div className="space-y-6">
      <form
        action={(fd) => {
          setDirty(false);
          return action(fd);
        }}
        onChange={() => setDirty(true)}
        className="space-y-7 rounded-[4px] border border-sand bg-paper p-6"
      >
        <input type="hidden" name="id" value={id} />

        <fieldset>
          <legend className="eyebrow text-taupe">Status</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {STATUSES.map((s) => (
              <label key={s.value} className="cursor-pointer">
                <input type="radio" name="status" value={s.value} defaultChecked={s.value === status} className="peer sr-only" />
                <span className="flex items-center justify-center rounded-full border border-sand px-3 py-2 text-sm text-umber transition-colors peer-checked:border-cocoa peer-checked:bg-cocoa peer-checked:text-ivory peer-focus-visible:ring-2 peer-focus-visible:ring-brass hover:border-cocoa">
                  {s.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="eyebrow text-taupe">Rating</legend>
          <div className="mt-3 flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className="cursor-pointer" title={`${n} of 5`}>
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  checked={currentRating === n}
                  onChange={() => setRating(n)}
                  className="peer sr-only"
                />
                <span
                  className={`block px-0.5 font-serif text-3xl leading-none transition-colors peer-focus-visible:text-walnut ${
                    currentRating && n <= currentRating ? "text-brass" : "text-sand hover:text-stone"
                  }`}
                >
                  ★
                </span>
                <span className="sr-only">{n} stars</span>
              </label>
            ))}
            {currentRating ? (
              <button
                type="button"
                onClick={() => {
                  setRating(null);
                  setDirty(true);
                }}
                className="ml-3 text-xs text-taupe underline underline-offset-2 hover:text-cocoa"
              >
                Clear
              </button>
            ) : null}
          </div>
        </fieldset>

        <div>
          <label htmlFor="notes" className="eyebrow text-taupe">
            Private notes
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={6}
            defaultValue={notes ?? ""}
            placeholder="Impressions, mutual connections, follow-ups…"
            className="mt-3 w-full resize-y rounded-[3px] border border-sand bg-ivory px-3.5 py-3 text-sm text-cocoa outline-none focus:border-cocoa"
          />
        </div>

        {state.error ? <p role="alert" className="text-sm text-error">{state.error}</p> : null}

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-taupe" aria-live="polite">
            {pending ? "Saving…" : state.ok && !dirty ? (
              <span className="inline-flex items-center gap-1 text-walnut">
                <Check className="size-3.5" /> Saved
              </span>
            ) : dirty ? "Unsaved changes" : null}
          </span>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-espresso disabled:opacity-70"
          >
            {pending ? <LoaderCircle className="size-4 animate-spin" /> : null}
            Save review
          </button>
        </div>
      </form>

      <form
        action={deleteApplication}
        onSubmit={(e) => {
          if (!confirm("Delete this application permanently? This cannot be undone.")) e.preventDefault();
        }}
        className="text-right"
      >
        <input type="hidden" name="id" value={id} />
        <button type="submit" className="inline-flex items-center gap-1.5 text-xs text-taupe transition-colors hover:text-error">
          <Trash2 className="size-3.5" /> Delete application
        </button>
      </form>
    </div>
  );
}
