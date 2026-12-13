import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";
import { ApplicationForm } from "./application-form";

const steps = ["Apply", "We review", "You're invited"];

export function ApplySection() {
  return (
    <section id="apply" className="scroll-mt-20 bg-blush-soft py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1180px] items-start gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col">
            <h2 className="font-serif text-title font-bold text-ink">Apply</h2>
            <p className="mt-3 text-lg font-medium text-ink-soft sm:text-xl">Your ideas belong here.</p>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
              Have an idea? Curious about startups? Ready to build something?{" "}
              <span className="font-semibold text-berry">We want to meet you.</span>
            </p>
            <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-blush-deep/70 bg-foam px-4 py-1.5 text-sm font-semibold text-berry">
              {site.meetupWhen} · {site.city} · Just {site.seats} seats
            </p>
            <ol className="mt-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-full bg-berry text-xs text-cream">{i + 1}</span>
                  {s}
                  {i < steps.length - 1 ? <span aria-hidden className="mx-1 h-px w-5 bg-blush-deep" /> : null}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="rounded-[1.75rem] border-2 border-blush bg-foam p-5 shadow-[0_20px_60px_-30px_rgb(23_39_31/0.3)] sm:p-9">
            <ApplicationForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
