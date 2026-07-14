import Image from "next/image";
import Link from "next/link";
import { Award, Globe2, Sparkles, Users2 } from "lucide-react";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/Marquee";
import JourneyTypes from "@/components/home/JourneyTypes";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import Testimonials from "@/components/Testimonials";
import DestinationCard from "@/components/cards/DestinationCard";
import ExperienceCard from "@/components/cards/ExperienceCard";
import TourCard from "@/components/cards/TourCard";
import GuideCard from "@/components/cards/GuideCard";
import { destinations, experiences, guides, tours } from "@/lib/data";
import { site } from "@/lib/site";

const stats = [
  { icon: Globe2, value: "60+", label: "Countries curated" },
  { icon: Users2, value: "4,200+", label: "Journeys planned" },
  { icon: Award, value: "14", label: "Years in private travel" },
  { icon: Sparkles, value: "4.9/5", label: "Average guest rating" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />

      {/* Stats / philosophy */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Travel planned by people who have actually been there."
            description="Every itinerary at Atlas Voyage is built by a specialist who has walked the route, stayed in the camp, or eaten at the table they're recommending. No brochures — only firsthand knowledge, refined over fourteen years."
            size="lg"
          />
          <div className="grid grid-cols-2 gap-6 sm:gap-8">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="border-l border-line pl-5">
                  <s.icon className="size-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-4 font-serif text-4xl text-ink">{s.value}</p>
                  <p className="mt-1 text-sm text-ink/55">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured countries / destinations */}
      <section className="bg-ivory-dim py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Featured Destinations"
              title="Seven continents. One standard of craft."
              description="From the Serengeti's dry grasslands to Kyoto's temple gardens, each region is shaped by specialists who live and breathe it."
            />
            <Reveal>
              <Button href="/destinations" variant="outline-dark" className="shrink-0">
                All destinations
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {destinations.slice(0, 8).map((d, i) => (
              <Reveal key={d.slug} delay={(i % 4) * 0.06}>
                <DestinationCard destination={d} priority={i < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury experiences */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Luxury Experiences"
              title="Choose your kind of extraordinary."
              description="Nine categories of travel, each with its own pace, guiding philosophy, and hand-picked partners."
            />
            <Reveal>
              <Button href="/experiences" variant="outline-dark" className="shrink-0">
                All experiences
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {experiences.slice(0, 8).map((e, i) => (
              <Reveal key={e.slug} delay={(i % 4) * 0.06}>
                <ExperienceCard experience={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Private tours */}
      <section className="grain bg-forest-deep py-20 text-ivory sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Private Tours"
            title="Fully planned journeys, ready to personalize."
            description="A starting point, not a fixed package — every tour below is refined around your dates, pace, and guest list."
            tone="light"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {tours.slice(0, 3).map((t, i) => (
              <Reveal key={t.slug} delay={i * 0.08}>
                <TourCard tour={t} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button href="/tours" variant="outline-light">
              View all private tours
            </Button>
          </div>
        </div>
      </section>

      {/* Journey types: adventure, family, honeymoon, business */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Journeys For Every Traveler"
            title="Adventure, family, romance, or business — planned around you."
            align="center"
          />
          <div className="mt-12">
            <JourneyTypes />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="grain relative overflow-hidden bg-ink py-24 sm:py-32">
        <Image
          src="https://images.unsplash.com/photo-1541089404510-5c9a779841fc?auto=format&fit=crop&w=2000&q=60"
          alt=""
          fill
          aria-hidden="true"
          className="object-cover opacity-20"
        />
        <div className="container relative">
          <SectionHeading eyebrow="Guest Stories" title="Journeys, in their own words." align="center" tone="light" />
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Travel blog preview */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="From The Journal"
              title="Field notes from our travel specialists."
              description="Season guides, packing advice, and the details that make the difference between a good trip and an exceptional one."
            />
            <Reveal>
              <Button href="/travel-guides" variant="outline-dark" className="shrink-0">
                All travel guides
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
            {guides.slice(0, 3).map((g, i) => (
              <Reveal key={g.slug} delay={i * 0.08}>
                <GuideCard guide={g} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="grain relative overflow-hidden bg-terracotta py-24 text-ivory sm:py-28">
        <div className="container relative flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-ivory/80">
              Start Planning
            </span>
            <h2 className="mt-4 text-balance font-serif text-4xl leading-tight sm:text-5xl">
              Your next journey deserves more than a search engine.
            </h2>
            <p className="mt-5 max-w-md text-ivory/85">
              Tell us where you&apos;re dreaming of, and a specialist will begin shaping your itinerary within one business day.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-4 text-sm font-medium text-ivory transition-transform hover:scale-105"
            >
              Plan My Journey
            </Link>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline text-sm font-medium">
              or call {site.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
