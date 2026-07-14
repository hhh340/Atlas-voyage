import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Compass } from "lucide-react";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { experiences } from "@/lib/data";

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experience = experiences.find((e) => e.slug === slug);
  if (!experience) return {};
  return {
    title: experience.name,
    description: experience.description,
    openGraph: {
      title: `${experience.name} | Atlas Voyage`,
      description: experience.tagline,
      images: [{ url: experience.hero }],
    },
  };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experience = experiences.find((e) => e.slug === slug);
  if (!experience) notFound();

  const others = experiences.filter((e) => e.slug !== experience.slug).slice(0, 4);

  return (
    <>
      <section className="grain relative flex h-[78svh] min-h-[560px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src={experience.hero}
          alt={experience.tagline}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
        <div className="container relative pb-20 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Experience
          </span>
          <h1 className="mt-4 max-w-3xl text-balance font-serif text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">
            {experience.name}
          </h1>
          <p className="mt-5 max-w-xl text-balance text-lg text-ivory/80">{experience.tagline}</p>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="text-balance font-serif text-2xl leading-snug text-ink sm:text-3xl">
              {experience.description}
            </p>
            <div className="mt-8 flex items-center gap-2 text-sm text-ink/60">
              <Compass className="size-4 text-gold" />
              Ideal for: <span className="font-medium text-ink">{experience.idealFor}</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              What&apos;s Included
            </h2>
            <ul className="mt-5 space-y-4">
              {experience.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-ink/75 sm:text-base">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {experience.gallery.length > 0 && (
        <section className="bg-ivory pb-20 sm:pb-28">
          <div className="container grid grid-cols-1 gap-4 sm:grid-cols-2">
            {experience.gallery.map((src, i) => (
              <Reveal key={src} delay={i * 0.08}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image
                    src={src}
                    alt={`${experience.name}, image ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 50vw, 90vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="grain bg-terracotta py-20 text-ivory sm:py-28">
        <div className="container flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <Reveal className="max-w-xl">
            <h2 className="text-balance font-serif text-3xl sm:text-4xl">
              Bring {experience.name.toLowerCase()} into your next journey.
            </h2>
            <p className="mt-3 text-ivory/85">
              Tell us your dates and destinations of interest — we&apos;ll shape an itinerary around this experience.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/contact" variant="outline-light" className="border-ivory/50">
              Plan My Journey
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="container">
          <h3 className="font-serif text-xl text-ink">Other experiences</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {others.map((e) => (
              <Link
                key={e.slug}
                href={`/experiences/${e.slug}`}
                className="link-underline text-sm font-medium text-ink/70 hover:text-ink"
              >
                {e.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
