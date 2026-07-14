import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Atlas Voyage concierge team to begin planning your next journey.",
};

const details = [
  { icon: Phone, label: "Phone", value: site.phoneDisplay, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Office", value: site.address },
  { icon: Clock, label: "Concierge", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <section className="grain relative flex h-[46svh] min-h-[360px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=2400&q=70"
          alt="Gondola passing beneath the Rialto Bridge in Venice"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="container relative pb-16 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">Get In Touch</span>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-5xl sm:text-6xl">
            Let&apos;s plan your next journey.
          </h1>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">We&apos;d love to hear from you.</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/65 sm:text-base">
              Whether you have a destination in mind or just know you need a break — tell us a little, and a specialist will take it from there.
            </p>

            <ul className="mt-10 space-y-6">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest">
                    <d.icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-ink/45">{d.label}</p>
                    {d.href ? (
                      <a href={d.href} className="link-underline font-medium text-ink">
                        {d.value}
                      </a>
                    ) : (
                      <p className="font-medium text-ink">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-ivory-dim/40 p-6 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
