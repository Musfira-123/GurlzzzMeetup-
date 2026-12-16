/**
 * Central site configuration. Edit these values to update copy that appears
 * in several places (header, footer, metadata, social share image).
 */
export const site = {
  name: "Meetup with Gurlzzz",
  shortName: "Meetup with Gurlzzz",
  city: "Karachi",
  tagline: "Strong coffee. Stronger founders.",
  description:
    "Girls Who Build: an application-only meetup for Karachi's ambitious girls to bring ideas, find co-founders and build what's next. Beyond freelancing, into building.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  seats: 20,
  meetupWhen: "21 December",
  meetupWhere: "A private café in Karachi",
  /** Hosts shown in the "Hosted by" section. Replace the LinkedIn links with the real profiles. */
  hosts: [
    {
      name: "Ayesha Owais",
      role: "Host",
      headline: "Agentic AI Engineer & Technical Content Writer",
      linkedin: "https://www.linkedin.com/in/ayesha-owais-58402a405/",
      photo: "/images/host-ayesha-owais.jpg",
    },
    {
      name: "Ayesha Mughal",
      role: "Host",
      linkedin: "https://www.linkedin.com/in/ayesha-mughal-in-tech/",
      photo: "/images/host-ayesha-mughal.png",
    },
  ],
  /** Organising team shown under the hosts. Photos are optional: until the file exists, the first letter shows. */
  team: [
    {
      name: "Musfira Owais",
      role: "Tech Lead",
      // Put the GitHub profile here, e.g. "https://github.com/username". The button stays hidden until then.
      link: { kind: "github", url: "https://github.com/" },
      photo: "/images/team-musfira-owais.jpg",
    },
    {
      name: "Humema Israr",
      role: "Media Lead & Founder Experience Lead",
      link: { kind: "linkedin", url: "https://www.linkedin.com/in/humema-israr-b184342b5/" },
      photo: "/images/team-humema-israr.jpg",
    },
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/ayesha-owais-58402a405/",
  },
} as const;
