import { Laptop, Rocket, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";

/** Three short beats that read as one thought: skills → the missing room → this meetup. */
const beats = [
  { icon: Laptop, title: "Skills aren't the problem.", body: "Most of us already have them." },
  { icon: Users, title: "The room is.", body: "Mentors, co-founders, people who push you." },
  { icon: Rocket, title: "So we're building one.", body: "Real ideas. Real teams. Real products." },
];

/** "The why": short dark green band with three icon beats. */
export function Spotlight() {
  return (
    <section id="the-why" className="scroll-mt-20 bg-berry py-20 text-cream sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-title font-bold text-balance">The Why</h2>
          <p className="mt-3 text-lg leading-relaxed text-balance text-cream/85 sm:text-xl">
            Pakistan has enough freelancers. <span className="font-semibold text-blush">It needs builders.</span>
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {beats.map(({ icon: Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 120}>
              <div className="flex h-full flex-col items-center rounded-[1.5rem] border border-cream/15 bg-cream/[0.06] px-6 py-8 text-center">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-blush text-ink">
                  <Icon className="size-7" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-cream/70">{body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
