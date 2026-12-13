import { ArrowUp, ArrowUpRight } from "lucide-react";
import { InstagramIcon, LinkedInIcon, Wordmark } from "@/components/brand-icons";
import { site } from "@/lib/site";

const nav = [
  { href: "#the-why", label: "The why" },
  { href: "#plan", label: "Event plan" },
  { href: "#hosts", label: "Hosts" },
  { href: "#faq", label: "FAQ" },
  { href: "#apply", label: "Apply" },
];

const social = [
  { href: site.social.linkedin, label: "LinkedIn", icon: LinkedInIcon },
  { href: site.social.instagram, label: "Instagram", icon: InstagramIcon },
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1180px] px-5 pt-16 pb-12 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="max-w-sm text-3xl leading-tight font-bold">
              The table is small. <span className="block text-blush">The ambition isn&rsquo;t.</span>
            </h2>
            <p className="mt-3 text-cream/70">A community of girls building what&rsquo;s next.</p>
            <a
              href="#apply"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-blush px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-blush-deep"
            >
              Save your seat
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <ul className="space-y-1 text-sm">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-1.5 text-cream/70 transition-colors hover:text-cream">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <ul>
              {social.map(({ href, label, icon: Icon }) => (
                <li key={label} className="border-b border-cream/15">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3.5 text-cream/80 transition-colors hover:text-cream"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="size-4" />
                      {label}
                    </span>
                    <ArrowUpRight className="size-4 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
          <Wordmark light className="text-lg" />
          <p className="text-xs text-cream/50">
            © {site.name} · {site.city}, Pakistan
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex size-10 items-center justify-center rounded-full bg-blush text-ink transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
