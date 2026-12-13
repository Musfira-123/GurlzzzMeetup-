import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[78svh] items-center overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_50%_35%,var(--color-blush-soft),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--color-latte)_1.2px,transparent_1.2px)] [background-size:24px_24px] [mask-image:radial-gradient(50%_55%_at_50%_45%,black,transparent)] opacity-70"
      />

      <div className="mx-auto max-w-[1180px] px-5 text-center sm:px-8">
        <p
          className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-blush-deep/70 bg-blush-soft px-4 py-1.5 text-xs font-semibold tracking-wide text-berry uppercase sm:text-sm"
          style={d(30)}
        >
          {site.meetupWhen} · {site.city} · Just {site.seats} girls
        </p>
        <h1 className="rise mx-auto max-w-4xl font-serif text-display font-bold text-balance text-ink" style={d(80)}>
          Bring an idea.
          <br />
          <span className="text-berry">Leave with a team.</span>
        </h1>
        <p className="rise mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl" style={d(160)}>
          A meetup for Karachi&rsquo;s girls who want to stop just dreaming and start building.
        </p>
        <div className="rise mt-9 flex flex-wrap justify-center gap-3" style={d(220)}>
          <a
            href="#apply"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-berry px-5 py-3.5 font-semibold text-cream transition-colors duration-300 hover:bg-berry-deep sm:px-7"
          >
            Apply now
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </a>
          <a
            href="#the-why"
            className="inline-flex items-center whitespace-nowrap rounded-full border border-blush-deep bg-blush px-5 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-blush-deep sm:px-7"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
}
