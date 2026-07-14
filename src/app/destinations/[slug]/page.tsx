import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Lightbulb, MapPinned } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import AbstractMap from "@/components/AbstractMap";
import WeatherWidget from "@/components/WeatherWidget";
import { destinations } from "@/lib/data";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((d) => d.slug === slug);
  if (!destination) return {};
  return {
    title: destination.name,
    description: destination.description,
    openGraph: {
      title: `${destination.name} | Atlas Voyage`,
      description: destination.tagline,
      images: [{ url: destination.hero }],
    },
  };
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = destinations.find((d) => d.slug === slug);
  if (!destination) notFound();

  const others = destinations.filter((d) => d.slug !== destination.slug).slice(0, 3);

  return (
    <>
      <section className="grain relative flex h-[78svh] min-h-[560px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src={destination.hero}
          alt={`${destination.name} — ${destination.tagline}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
        <div className="container relative pb-20 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            {destination.region}
          </span>
          <h1 className="mt-4 max-w-3xl text-balance font-serif text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">
            {destination.name}
          </h1>
          <p className="mt-5 max-w-xl text-balance text-lg text-ivory/80">{destination.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {destination.countries.map((c) => (
              <span
                key={c}
                className="rounded-full border border-ivory/25 px-3.5 py-1.5 text-xs font-medium tracking-wide text-ivory/85"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="text-balance font-serif text-2xl leading-snug text-ink sm:text-3xl">
              {destination.description}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {destination.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-ink/75 sm:text-base">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Gallery strip */}
      {destination.gallery.length > 0 && (
        <section className="bg-ivory pb-20 sm:pb-28">
          <div className="container grid grid-cols-1 gap-4 sm:grid-cols-3">
            {destination.gallery.map((src, i) => (
              <Reveal key={src} delay={i * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={src}
                    alt={`${destination.name} scenery, image ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 33vw, 90vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Itineraries */}
      <section className="bg-ivory-dim py-20 sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Sample Itineraries"
            title={`Two ways to experience ${destination.name}`}
            description="Every itinerary is a starting point — refined around your dates, pace, and interests."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {destination.itineraries.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.1}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-ivory p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl text-ink">{it.title}</h3>
                    <span className="shrink-0 text-sm font-medium text-gold">{it.days} days</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{it.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
                    {it.stops.map((s, idx) => (
                      <span key={s} className="flex items-center gap-2 text-xs text-ink/55">
                        {s}
                        {idx < it.stops.length - 1 && <span aria-hidden="true">&rarr;</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map + weather */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <MapPinned className="size-4" /> Featured Stops
            </div>
            <AbstractMap pins={destination.pins} name={destination.name} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Seasonal Guide
            </div>
            <WeatherWidget seasons={destination.seasons} />
          </Reveal>
        </div>
      </section>

      {/* Travel tips */}
      <section className="grain bg-forest-deep py-20 text-ivory sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              <Lightbulb className="size-4" /> Travel Tips
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl">Before you go.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-5 sm:grid-cols-2">
              {destination.travelTips.map((tip) => (
                <li key={tip} className="border-l border-gold/40 pl-4 text-sm leading-relaxed text-ivory/80">
                  {tip}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Other destinations + CTA */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-ivory-dim/60 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-serif text-2xl text-ink sm:text-3xl">
                Ready to start planning {destination.name}?
              </h2>
              <p className="mt-2 max-w-lg text-sm text-ink/65">
                Share your dates and interests — a specialist will begin shaping your itinerary within one business day.
              </p>
            </div>
            <Button href="/contact" className="shrink-0">
              Plan My Journey
            </Button>
          </div>

          <div className="mt-16">
            <h3 className="font-serif text-xl text-ink">Explore other regions</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {others.map((d) => (
                <Link
                  key={d.slug}
                  href={`/destinations/${d.slug}`}
                  className="link-underline text-sm font-medium text-ink/70 hover:text-ink"
                >
                  {d.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
