import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Globe2, HandHeart, ShieldCheck, Sparkles, Users2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "The story, philosophy, and specialists behind Atlas Voyage — a private travel atelier founded in 2011.",
};

const values = [
  {
    icon: Compass,
    title: "Firsthand Knowledge",
    description: "Every itinerary is built by someone who has walked the route or stayed in the camp — never from a brochure.",
  },
  {
    icon: ShieldCheck,
    title: "Total Transparency",
    description: "No hidden fees, no bundled surprises. What you're quoted is what you pay, always itemized.",
  },
  {
    icon: HandHeart,
    title: "Considered Partners",
    description: "We work with a short list of properties and guides we'd choose ourselves — chosen for craft, not commission.",
  },
  {
    icon: Sparkles,
    title: "Unhurried Pace",
    description: "We build in space for the unplanned moment — the trip you remember is rarely the one on the itinerary.",
  },
];

const process = [
  { step: "01", title: "Discover", description: "A conversation about how you actually want to travel — pace, interests, and the moments you don't want to miss." },
  { step: "02", title: "Design", description: "Your specialist drafts an itinerary, refined with you until every detail feels right." },
  { step: "03", title: "Depart", description: "We handle logistics, permits, and transfers — your only job is to show up." },
  { step: "04", title: "Delight", description: "24/7 concierge support throughout your journey, and a debrief once you're home." },
];

export default function AboutPage() {
  return (
    <>
      <section className="grain relative flex h-[62svh] min-h-[460px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1465156799763-2c087c332922?auto=format&fit=crop&w=2400&q=80"
          alt="Full moon rising over a cloud-covered coastline at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="container relative pb-16 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            About Atlas Voyage
          </span>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-5xl sm:text-6xl">
            Travel planned the way it used to be.
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Our Story</span>
            <h2 className="mt-4 text-balance font-serif text-3xl text-ink sm:text-4xl">
              Founded on a simple frustration.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-base leading-relaxed text-ink/70 sm:text-lg">
            <p>
              Atlas Voyage began in {site.founded} out of a simple frustration: too many &ldquo;luxury&rdquo; trips were being planned from spreadsheets by people who had never set foot in the places they were selling.
            </p>
            <p>
              We built something different — a small team of specialists, each responsible for the regions they know firsthand, working directly with a short list of camps, captains, and guides we&apos;d trust with our own family&apos;s trip.
            </p>
            <p>
              Fourteen years later, that principle hasn&apos;t changed. We&apos;ve grown to cover sixty-plus countries, but every itinerary still passes through someone who has actually been there.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-ivory-dim py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="What We Believe" title="The principles behind every itinerary." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-ivory p-7">
                  <v.icon className="size-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-5 font-serif text-lg text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="grain bg-ink py-20 text-ivory sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="How We Work" title="From first call to homecoming." tone="light" />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.1}>
                <span className="font-serif text-4xl text-gold">{p.step}</span>
                <h3 className="mt-4 font-serif text-xl text-ivory">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">{p.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats + specialists */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Our Specialists</span>
            <h2 className="mt-4 text-balance font-serif text-3xl text-ink sm:text-4xl">
              Former guides, sommeliers, and expedition leaders.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/65">
              Our team includes a former safari guide from the Maasai Mara, a certified sommelier who spent a decade in Tuscany, and a mountaineer who has summited across three continents. Between them, every itinerary is reviewed by someone who has lived it.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              {[
                { icon: Globe2, value: "60+", label: "Countries curated" },
                { icon: Users2, value: "4,200+", label: "Journeys planned" },
                { icon: Sparkles, value: "4.9/5", label: "Average guest rating" },
                { icon: ShieldCheck, value: "24/7", label: "Concierge support" },
              ].map((s) => (
                <div key={s.label} className="border-l border-line pl-5">
                  <s.icon className="size-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-4 font-serif text-3xl text-ink">{s.value}</p>
                  <p className="mt-1 text-sm text-ink/55">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-terracotta py-20 text-ivory sm:py-24">
        <div className="container flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <Reveal className="max-w-xl">
            <h2 className="text-balance font-serif text-3xl sm:text-4xl">Let&apos;s start with a conversation.</h2>
            <p className="mt-3 text-ivory/85">No forms to wade through — just tell us how you want to travel.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/contact" variant="outline-light" className="border-ivory/50">
              Get In Touch
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
