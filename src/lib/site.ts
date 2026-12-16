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
  /**
   * The team, in the order shown. "role" is the pink pill: keep it short so it stays on one line.
   * Photos are optional: until the file exists in /public/images, the first letter shows.
   * A bare "https://www.linkedin.com/" or "https://github.com/" hides the profile button.
   */
  team: [
    {
      name: "Ayesha Owais",
      role: "Founder · AI/ML Engineer",
      link: { kind: "linkedin", url: "https://www.linkedin.com/in/ayesha-owais-58402a405/" },
      photo: "/images/host-ayesha-owais.jpg",
    },
    {
      // Placeholder: replace with the co-founder's real name, LinkedIn and photo.
      name: "Hurulai Nuez",
      role: "Co-Founder",
      link: { kind: "linkedin", url: "https://www.linkedin.com/" },
      photo: "/images/team-co-founder.jpg",
    },
    {
      name: "Ayesha Mughal",
      role: "Co-Host · Agentic AI Engineer",
      link: { kind: "linkedin", url: "https://www.linkedin.com/in/ayesha-mughal-in-tech/" },
      photo: "/images/host-ayesha-mughal.png",
    },
    {
      name: "Musfira Owais",
      role: "Tech Lead · Full-Stack Developer",
      link: { kind: "github", url: "https://github.com/Musfira-123" },
      photo: "/images/team-musfira-owais.jpg",
    },
    {
      name: "Humema Israr",
      role: "Media & Founder Experience Lead",
      link: { kind: "linkedin", url: "https://www.linkedin.com/in/humema-israr-b184342b5/" },
      photo: "/images/team-humema-israr.jpg",
    },
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/ayesha-owais-58402a405/",
  },
} as const;
