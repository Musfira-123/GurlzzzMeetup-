import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { resolve } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";

type Person = {
  name: string;
  role: string;
  /** Optional one-line headline under the role, like a LinkedIn headline. */
  headline?: string;
  photo: string;
  link: { kind: "github" | "linkedin"; url: string };
};

const hosts: Person[] = site.hosts.map((h) => ({ ...h, link: { kind: "linkedin", url: h.linkedin } }));
const team: Person[] = site.team.map((t) => ({ ...t, link: { kind: t.link.kind, url: t.link.url } }));

/** Round photo, or the first letter until the photo file is added to /public/images. */
function Avatar({ person, size }: { person: Person; size: "lg" | "md" }) {
  const src = resolve(person.photo);
  const box = size === "lg" ? "size-32" : "size-24";
  return (
    <div className={`relative ${box} overflow-hidden rounded-full border-4 border-blush bg-blush-soft`}>
      {src ? (
        <Image src={src} alt={`Photo of ${person.name}`} fill sizes={size === "lg" ? "128px" : "96px"} className="object-cover" />
      ) : (
        <span aria-hidden className="flex size-full items-center justify-center text-4xl font-semibold text-berry">
          {person.name.charAt(0)}
        </span>
      )}
    </div>
  );
}

function PersonCard({ person, size }: { person: Person; size: "lg" | "md" }) {
  const Icon = person.link.kind === "github" ? GitHubIcon : LinkedInIcon;
  // A bare "https://github.com/" is a placeholder, not a profile: hide the button rather than send people to the homepage.
  const hasProfile = new URL(person.link.url).pathname.replace(/\/+$/, "") !== "";
  return (
    <article
      className={`flex h-full flex-col items-center rounded-[1.75rem] border-2 border-blush bg-cream text-center ${
        size === "lg" ? "p-7" : "p-6"
      }`}
    >
      <Avatar person={person} size={size} />
      <h3 className={`mt-5 font-semibold text-ink ${size === "lg" ? "text-2xl" : "text-xl"}`}>{person.name}</h3>
      <p className="mt-1.5 rounded-full bg-blush-soft px-3 py-0.5 text-sm font-semibold text-berry">{person.role}</p>
      {person.headline && <p className="mt-3 max-w-xs text-sm font-medium text-ink/75">{person.headline}</p>}
      {hasProfile && (
      <a
        href={person.link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-5 inline-flex items-center gap-2 rounded-full bg-berry px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-berry-deep"
      >
        <Icon className="size-4" />
        {person.link.kind === "github" ? "GitHub" : "LinkedIn"}
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
      </a>
      )}
    </article>
  );
}

export function Hosts() {
  return (
    <section id="hosts" className="scroll-mt-20 bg-foam py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeading align="center" title="Hosted By" subtitle="Meet your hosts." />

        <ul className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
          {hosts.map((h, i) => (
            <Reveal as="li" key={h.name} delay={i * 100}>
              <PersonCard person={h} size="lg" />
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <h3 className="mt-16 text-center text-sm font-semibold tracking-wide text-ink-soft uppercase">The team</h3>
        </Reveal>
        <ul className="mx-auto mt-6 grid max-w-3xl gap-5 sm:grid-cols-2">
          {team.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 100}>
              <PersonCard person={t} size="lg" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
