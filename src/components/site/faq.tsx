import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export const faqs = [
  { q: "Who can apply?", a: "Any girl interested in tech, startups, entrepreneurship or building products." },
  {
    q: "How many seats are there?",
    a: `Just ${site.seats} girls. Everyone meets together on ${site.meetupWhen}, so we keep the room small enough for every girl to pitch, share and connect.`,
  },
  { q: "Do I need 15K followers?", a: "No. We value ideas over followers." },
  { q: "Can content creators apply?", a: "Yes, if they're interested in building beyond content." },
  { q: "Is it free?", a: "Yes. Completely free." },
  { q: "When will I hear back?", a: "Selected applicants will receive an invitation through email or phone." },
];

export function Faq() {
  return (
    <section id="faq" className="bg-foam py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading title="Questions?" />
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 4) * 60}>
              <details className="faq group rounded-2xl bg-cream transition-colors open:bg-blush-soft border border-transparent open:border-blush" name="faq">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-5 text-left sm:p-6">
                  <span className="text-lg font-semibold text-ink sm:text-xl">{f.q}</span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blush text-ink transition-transform duration-500 group-open:rotate-45">
                    <Plus className="size-4" strokeWidth={2.4} />
                  </span>
                </summary>
                <p className="max-w-2xl px-5 pb-6 text-[1.02rem] leading-relaxed text-ink-soft sm:px-6">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
