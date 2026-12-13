import { ArrowUpRight } from "lucide-react";
import { LinkedInIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function Hosts() {
  return (
    <section id="hosts" className="scroll-mt-20 bg-foam py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading align="center" title="Hosted By" subtitle="Meet your hosts." />

        <ul className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
          {site.hosts.map((h, i) => (
            <Reveal as="li" key={h.name} delay={i * 100}>
              <article className="flex h-full flex-col items-center rounded-[1.75rem] border-2 border-blush bg-cream p-7 text-center">
                {/* Initial until a real photo is added */}
                <div
                  aria-hidden
                  className={`flex size-32 items-center justify-center rounded-full border-4 border-blush text-5xl font-semibold ${
                    i % 2 ? "bg-berry text-cream" : "bg-blush-soft text-berry"
                  }`}
                >
                  {h.name.charAt(0)}
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-ink">{h.name}</h3>
                <p className="mt-1 text-sm font-semibold text-ink-soft">{h.role}</p>
                <a
                  href={h.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-berry px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-berry-deep"
                >
                  <LinkedInIcon className="size-4" />
                  LinkedIn
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
