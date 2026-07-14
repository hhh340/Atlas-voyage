import Link from "next/link";
import { Compass, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, site } from "@/lib/site";
import Newsletter from "@/components/Newsletter";

export default function Footer() {
  return (
    <footer className="grain bg-ink text-ivory">
      <div className="container border-b border-line-dark py-16 lg:py-20">
        <Newsletter tone="dark" />
      </div>

      <div className="container grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-8 lg:py-20">
        <div>
          <Link href="/" className="flex items-center gap-2 font-serif text-2xl text-ivory">
            <Compass className="size-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
            {site.shortName}
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
            {site.description}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Atlas Voyage on Instagram"
              className="flex size-10 items-center justify-center rounded-full border border-line-dark text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory/50">Explore</h3>
          <ul className="mt-5 space-y-3">
            {footerLinks.explore.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link-underline text-sm text-ivory/75 hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory/50">Company</h3>
          <ul className="mt-5 space-y-3">
            {footerLinks.company.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link-underline text-sm text-ivory/75 hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory/50">Concierge</h3>
          <ul className="mt-5 space-y-4 text-sm text-ivory/75">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={`mailto:${site.email}`} className="link-underline">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container flex flex-col-reverse items-center gap-4 border-t border-line-dark py-8 text-xs text-ivory/45 sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <div className="flex gap-6">
          {footerLinks.legal.map((l) => (
            <Link key={l.label} href={l.href} className="link-underline hover:text-ivory/70">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
