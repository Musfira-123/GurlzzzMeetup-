import { BookOpen, CalendarDays, Flame, Hammer, Lightbulb, Presentation, Trophy, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";

/** The key dates. Replace the "when" values once the dates are fixed. */
const dates = [
  { label: "Meetup day", when: site.meetupWhen, note: `All girls together · Just ${site.seats} seats` },
  { label: "90-day build", when: "Starts right after", note: "Teams build together" },
  { label: "Reunion", when: "90 days later", note: "Teams show what they built" },
];

/** What happens at the meetup, in order. */
const agenda = [
  { icon: Lightbulb, title: "Bring your idea", body: "One tech or startup idea that could solve a problem in Pakistan." },
  { icon: Presentation, title: "Present your idea", body: "Explain the problem and how your solution could work." },
  { icon: Flame, title: "Roast my idea", body: "Honest feedback. Others find the gaps and help make it better." },
  { icon: Users, title: "Find your co-founder", body: "Meet girls with different skills who share your vision." },
  { icon: BookOpen, title: "Share what you know", body: "Everyone teaches one skill, tool or lesson to the room." },
];

const after = [
  { icon: Hammer, title: "The 90-day build challenge", body: "Form teams, pick an idea and turn it into something real." },
  { icon: Trophy, title: "The reunion", body: "Every team presents what they built and how far they came." },
];

export function Experience() {
  return (
    <section id="plan" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading align="center" title="Event Plan" />

        {/* Dates */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {dates.map((d, i) => (
            <Reveal as="li" key={d.label} delay={i * 80}>
              <div className="flex h-full items-center gap-4 rounded-2xl border-2 border-blush bg-foam p-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blush text-ink">
                  <CalendarDays className="size-6" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">{d.label}</p>
                  <p className="mt-0.5 text-lg font-semibold text-ink">{d.when}</p>
                  <p className="text-sm text-ink-soft">{d.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Agenda timeline */}
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="text-sm font-semibold tracking-wide text-ink-soft uppercase">At the meetup</h3>
            </Reveal>
            <ol className="relative mt-5 space-y-3">
              <span aria-hidden className="absolute top-6 bottom-6 left-6 w-px bg-blush-deep/50" />
              {agenda.map(({ icon: Icon, title, body }, i) => (
                <Reveal as="li" key={title} delay={i * 70} className="relative flex gap-4">
                  <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-blush bg-cream text-berry">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <div className="flex-1 rounded-2xl bg-foam px-5 py-4">
                    <p className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-blush-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-lg font-semibold text-ink">{title}</span>
                    </p>
                    <p className="mt-1 text-ink-soft">{body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* After the meetup */}
          <Reveal delay={120} className="flex flex-col lg:col-span-5">
            <h3 className="text-sm font-semibold tracking-wide text-ink-soft uppercase">After the meetup</h3>
            {/* Same top as the timeline, stretched to its bottom, steps spaced evenly inside */}
            <div className="mt-5 flex flex-1 flex-col justify-center rounded-[1.75rem] border-4 border-blush bg-berry p-6 text-cream sm:p-8">
              <ol className="flex flex-1 flex-col justify-evenly gap-8">
                {after.map(({ icon: Icon, title, body }, i) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blush text-ink">
                      <Icon className="size-6" strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-cream/60 tabular-nums">
                        {String(agenda.length + i + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-0.5 text-xl font-semibold">{title}</p>
                      <p className="mt-1.5 leading-relaxed text-cream/75">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
