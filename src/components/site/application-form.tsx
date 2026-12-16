"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { submitApplication, type ApplyState } from "@/app/actions/apply";
import {
  applicationSchema,
  fieldErrors,
  formInput,
  INTERESTS,
  type ApplicationFieldErrors,
  type ApplicationInput,
} from "@/lib/application-schema";

type FieldName = keyof ApplicationInput;

/** The form is split into three short steps so each one fits on screen. */
const STEPS: { title: string; fields: FieldName[] }[] = [
  { title: "About you", fields: ["fullName", "email", "phone", "occupation", "linkedinUrl"] },
  { title: "What you're into", fields: ["interests", "builtBefore"] },
  { title: "Your idea", fields: ["problem", "goals", "consent"] },
];

const inputBase =
  "w-full rounded-xl border bg-cream px-4 py-2.5 sm:py-3 text-base sm:text-[0.98rem] text-ink placeholder:text-stone outline-none transition-[border-color,box-shadow] duration-200 focus:border-blush-deep focus:ring-4 focus:ring-blush/60";

function Field({
  name,
  label,
  hint,
  optional,
  error,
  children,
  className = "",
}: {
  name: FieldName;
  label: string;
  hint?: ReactNode;
  optional?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="flex items-baseline justify-between gap-3 text-sm font-semibold text-ink">
        {label}
        {optional ? <span className="text-xs font-normal text-taupe">Optional</span> : null}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] text-error" role="alert">
          <CircleAlert className="size-3.5 shrink-0" strokeWidth={2} />
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[0.8rem] text-taupe">{hint}</p>
      ) : null}
    </div>
  );
}

/** Textarea with a live "x / min characters" hint. */
function LongAnswer({
  name,
  label,
  placeholder,
  min,
  max,
  rows = 3,
  error,
  aria,
  border,
}: {
  name: FieldName;
  label: string;
  placeholder: string;
  min: number;
  max: number;
  rows?: number;
  error?: string;
  aria: object;
  border: string;
}) {
  const [count, setCount] = useState(0);
  return (
    <Field
      name={name}
      label={label}
      error={error}
      hint={min > 2 ? (count < min ? `${count} / ${min} characters minimum` : "Looks good") : undefined}
    >
      <textarea
        id={name}
        name={name}
        rows={rows}
        maxLength={max}
        placeholder={placeholder}
        onInput={(e) => setCount(e.currentTarget.value.trim().length)}
        className={`${inputBase} resize-none ${border}`}
        {...aria}
      />
    </Field>
  );
}

const initial: ApplyState = { status: "idle" };

/** Answers are kept in this browser until the application is sent, so a refresh or a failed send loses nothing. */
const DRAFT_KEY = "gurlzzz-apply-draft";

function saveDraft(form: HTMLFormElement) {
  const draft: Record<string, string | string[] | boolean> = {};
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name || el.name === "company_fax") continue;
    if (el.type === "checkbox") {
      if (el.name === "consent") draft.consent = el.checked;
      else if (el.checked) draft[el.name] = [...((draft[el.name] as string[]) ?? []), el.value];
    } else {
      draft[el.name] = el.value;
    }
  }
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {}
}

function restoreDraft(form: HTMLFormElement) {
  let draft: Record<string, string | string[] | boolean>;
  try {
    draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
  } catch {
    return;
  }
  if (!draft) return;
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name || !(el.name in draft)) continue;
    const v = draft[el.name];
    if (el.type === "checkbox") el.checked = Array.isArray(v) ? v.includes(el.value) : v === true;
    else if (typeof v === "string") el.value = v;
  }
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {}
}

export function ApplicationForm() {
  const [state, setState] = useState<ApplyState>(initial);
  const [pending, startTransition] = useTransition();
  const [errors, setErrors] = useState<ApplicationFieldErrors>({});
  const [step, setStep] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (formRef.current) restoreDraft(formRef.current);
  }, []);

  const focusField = (name?: string) => {
    if (name) requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus());
  };

  /** Errors for all fields, from the shared schema. */
  const validateAll = () => {
    const fd = new FormData(formRef.current!);
    const parsed = applicationSchema.safeParse(formInput(fd));
    return { fd, errs: parsed.success ? {} : fieldErrors(parsed.error) };
  };

  const stepErrors = (errs: ApplicationFieldErrors, i: number) =>
    Object.fromEntries(Object.entries(errs).filter(([k]) => STEPS[i].fields.includes(k as FieldName))) as ApplicationFieldErrors;

  function next() {
    const errs = stepErrors(validateAll().errs, step);
    setErrors(errs);
    if (Object.keys(errs).length) return focusField(Object.keys(errs)[0]);
    setStep((s) => s + 1);
    focusField(STEPS[step + 1].fields[0]);
  }

  function back() {
    setErrors({});
    setStep((s) => s - 1);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();

    const { fd, errs } = validateAll();
    if (Object.keys(errs).length) {
      const firstStep = STEPS.findIndex((s) => s.fields.some((f) => f in errs));
      setStep(firstStep);
      setErrors(stepErrors(errs, firstStep));
      return focusField(Object.keys(stepErrors(errs, firstStep))[0]);
    }

    setErrors({});
    setFailed(false);
    startTransition(async () => {
      let result: ApplyState;
      try {
        result = await submitApplication(state, fd);
      } catch {
        // The request never got an answer: a dropped connection, or the page is older than the live site.
        // Keep the answers and ask for a refresh instead of letting the whole page crash.
        saveDraft(formRef.current!);
        setFailed(true);
        setState({ status: "error", message: "Your application didn\u2019t go through. Your answers are saved: refresh the page and press Submit again." });
        return;
      }
      if (result.status === "success") clearDraft();
      setState(result);
      if (result.status === "error" && result.errors) {
        const firstStep = Math.max(0, STEPS.findIndex((s) => s.fields.some((f) => f in result.errors!)));
        setStep(firstStep);
        setErrors(result.errors);
        focusField(Object.keys(result.errors)[0]);
      }
    });
  }

  function clearError(name: string) {
    if (name in errors) {
      setErrors((prev) => {
        const nextErrs = { ...prev };
        delete nextErrs[name as FieldName];
        return nextErrs;
      });
    }
  }

  const err = (n: FieldName) => errors[n];
  const aria = (n: FieldName) => (err(n) ? { "aria-invalid": true, "aria-describedby": `${n}-error` } : {});
  const border = (n: FieldName) => (err(n) ? "border-error/70" : "border-latte");

  if (state.status === "success") {
    return (
      <div className="flex min-h-[28rem] flex-col items-center justify-center px-4 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-teal text-cream">
          <Check className="size-8" strokeWidth={2.4} />
        </span>
        <h3 className="mt-6 font-serif text-4xl font-bold text-ink">
          Thank you{state.firstName ? `, ${state.firstName}` : ""}!
        </h3>
        <p className="mt-4 max-w-sm leading-relaxed text-ink-soft">
          Your application is with our team. We read every one by hand, and selected applicants will hear from
          us by email or phone.
        </p>
      </div>
    );
  }

  const isLast = step === STEPS.length - 1;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={(e) => {
        clearError((e.target as EventTarget & { name?: string }).name ?? "");
        saveDraft(e.currentTarget);
      }}
      noValidate
      aria-describedby={state.status === "error" ? "form-status" : undefined}
    >
      {/* Progress */}
      <div className="flex items-center justify-between gap-4">
        <p className="font-serif text-2xl font-bold text-ink">{STEPS[step].title}</p>
        <p className="text-sm font-medium text-taupe" aria-live="polite">
          Step {step + 1} of {STEPS.length}
        </p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden>
        {STEPS.map((s, i) => (
          <span key={s.title} className={`h-1.5 rounded-full transition-colors duration-300 ${i <= step ? "bg-blush-deep" : "bg-latte"}`} />
        ))}
      </div>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Step 1 */}
      <div hidden={step !== 0} className="mt-5 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5">
        <Field name="fullName" label="Full name" error={err("fullName")}>
          <input id="fullName" name="fullName" autoComplete="name" className={`${inputBase} ${border("fullName")}`} {...aria("fullName")} />
        </Field>
        <Field name="email" label="Email address" error={err("email")}>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" className={`${inputBase} ${border("email")}`} {...aria("email")} />
        </Field>
        <Field name="phone" label="Contact number" error={err("phone")}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+92 3xx xxxxxxx" className={`${inputBase} ${border("phone")}`} {...aria("phone")} />
        </Field>
        <div className="sm:col-span-2">
          <LongAnswer
            name="occupation"
            label="What do you currently do?"
            placeholder="Student, freelancer, designer, developer… tell us a little."
            min={2}
            max={1000}
            rows={2}
            error={err("occupation")}
            aria={aria("occupation")}
            border={border("occupation")}
          />
        </div>
        <Field name="linkedinUrl" label="LinkedIn profile" optional error={err("linkedinUrl")} className="sm:col-span-2">
          <input id="linkedinUrl" name="linkedinUrl" type="url" inputMode="url" placeholder="linkedin.com/in/your-name" className={`${inputBase} ${border("linkedinUrl")}`} {...aria("linkedinUrl")} />
        </Field>
      </div>

      {/* Step 2 */}
      <div hidden={step !== 1} className="mt-5 grid gap-5 sm:mt-7 sm:gap-6">
        <fieldset {...aria("interests")}>
          <legend className="text-sm font-semibold text-ink">
            What are you interested in? <span className="font-normal text-taupe">Pick all that fit.</span>
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <label
                key={i}
                className={`flex cursor-pointer items-center gap-2 rounded-full border bg-cream px-4 py-2.5 text-sm font-medium text-ink transition-colors has-[:checked]:border-blush-deep has-[:checked]:bg-blush has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-blush/60 ${border("interests")}`}
              >
                <input type="checkbox" name="interests" value={i} className="peer sr-only" />
                <Check className="hidden size-4 peer-checked:block" strokeWidth={2.4} />
                {i}
              </label>
            ))}
          </div>
          {err("interests") ? (
            <p id="interests-error" className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] text-error" role="alert">
              <CircleAlert className="size-3.5 shrink-0" strokeWidth={2} />
              {err("interests")}
            </p>
          ) : null}
        </fieldset>
        <LongAnswer
          name="builtBefore"
          label="Have you built anything before?"
          placeholder="An app, a website, a small business, a side project… or not yet, and that's fine."
          min={2}
          max={1000}
          error={err("builtBefore")}
          aria={aria("builtBefore")}
          border={border("builtBefore")}
        />
      </div>

      {/* Step 3 */}
      <div hidden={step !== 2} className="mt-5 grid gap-4 sm:mt-7 sm:gap-5">
        <LongAnswer
          name="problem"
          label="What problem in Pakistan would you love to solve?"
          placeholder="The problem, who has it, and why it matters to you."
          min={20}
          max={1200}
          error={err("problem")}
          aria={aria("problem")}
          border={border("problem")}
        />
        <LongAnswer
          name="goals"
          label="What do you want to gain from this meetup?"
          placeholder="A co-founder, feedback, a team, new skills…"
          min={20}
          max={1200}
          error={err("goals")}
          aria={aria("goals")}
          border={border("goals")}
        />
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft">
            <input type="checkbox" name="consent" className="mt-0.5 size-4 shrink-0 cursor-pointer accent-berry" {...aria("consent")} />
            I&rsquo;m based in Karachi, and the team may review my application.
          </label>
          {err("consent") ? (
            <p id="consent-error" className="mt-1.5 flex items-center gap-1.5 pl-7 text-[0.82rem] text-error" role="alert">
              <CircleAlert className="size-3.5" strokeWidth={2} />
              {err("consent")}
            </p>
          ) : null}
        </div>
      </div>

      {state.status === "error" ? (
        <p id="form-status" role="alert" className="mt-6 rounded-xl border border-error/30 bg-error/5 px-4 py-3 text-sm text-error">
          {state.message}
          {failed ? (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-3 block rounded-full bg-berry px-5 py-2 font-semibold text-cream transition-colors hover:bg-berry-deep"
            >
              Refresh page
            </button>
          ) : null}
        </p>
      ) : null}

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8">
        {step > 0 ? (
          <button
            type="button"
            onClick={back}
            className="inline-flex items-center gap-2 rounded-full px-2 py-3 font-semibold text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" /> Back
          </button>
        ) : (
          <span className="text-xs text-taupe sm:text-sm">About 3 minutes</span>
        )}
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-berry px-7 py-3.5 font-semibold text-cream transition-colors duration-300 hover:bg-berry-deep disabled:cursor-wait disabled:opacity-80"
        >
          {isLast ? (
            pending ? (
              "Submitting…"
            ) : (
              <span>
                Submit<span className="hidden sm:inline"> application</span>
              </span>
            )
          ) : (
            "Continue"
          )}
          {pending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          )}
        </button>
      </div>
    </form>
  );
}
