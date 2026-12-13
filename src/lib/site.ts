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
  meetupWhen: "20 December",
  meetupWhere: "A private café in Karachi",
  /** Hosts shown in the "Hosted by" section. Replace the LinkedIn links with the real profiles. */
  hosts: [
    { name: "Ayesha", role: "Host", linkedin: "https://www.linkedin.com/in/ayesha-owais-58402a405/" },
    { name: "Warda", role: "Host", linkedin: "https://www.linkedin.com/in/wardaowais/" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
  },
} as const;
