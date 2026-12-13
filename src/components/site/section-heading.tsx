import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type Props = {
  title: ReactNode;
  subtitle?: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

/** Plain, centred-or-left section heading: large title with a smaller secondary headline below. */
export function SectionHeading({ title, subtitle, intro, align = "left", className = "" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : ""} ${className}`}>
      <Reveal>
        <h2 className="font-serif text-title font-bold text-balance text-ink">{title}</h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={60}>
          <p className={`mt-3 text-lg leading-relaxed text-pretty text-ink-soft sm:text-xl ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>
            {subtitle}
          </p>
        </Reveal>
      ) : null}
      {intro ? (
        <Reveal delay={120}>
          <p className={`mt-4 leading-relaxed text-pretty text-ink-soft ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
