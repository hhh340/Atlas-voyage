import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, Clock, Users, Wallet } from "lucide-react";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import TourCard from "@/components/cards/TourCard";
import { tours } from "@/lib/data";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = tours.find((t) => t.slug === slug);
  if (!tour) return {};
  return {
    title: tour.name,
    description: tour.summary,
    openGraph: { title: `${tour.name} | Atlas Voyage`, description: tour.summary, images: [{ url: tour.hero }] },
  };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find((t) => t.slug === slug);
  if (!tour) notFound();

  const facts = [
    { icon: Clock, label: "Duration", value: tour.duration },
    { icon: Users, label: "Group Size", value: tour.groupSize },
    { icon: Wallet, label: "Starting From", value: tour.priceFrom },
  ];

  const others = tours.filter((t) => t.slug !== tour.slug).slice(0, 2);

  return (
    <>
      <section className="grain relative flex h-[78svh] min-h-[560px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image src={tour.hero} alt={tour.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
        <div className="container relative pb-20 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            {tour.region}
          </span>
          <h1 className="mt-4 max-w-3xl text-balance font-serif text-5xl leading-[1.03] sm:text-6xl">
            {tour.name}
          </h1>
          <p className="mt-5 max-w-xl text-balance text-lg text-ivory/80">{tour.summary}</p>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="container grid grid-cols-1 gap-6 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-line p-6">
              <f.icon className="size-5 text-gold" aria-hidden="true" />
              <p className="mt-3 text-xs uppercase tracking-wide text-ink/45">{f.label}</p>
              <p className="mt-1 font-serif text-xl text-ink">{f.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory pb-20 sm:pb-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Journey Highlights
            </h2>
            <ul className="mt-5 space-y-4">
              {tour.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-ink/75 sm:text-base">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-ivory-dim/60 p-8">
              <h2 className="font-serif text-2xl text-ink">Every detail, refined for you.</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                This itinerary is a starting point. Our concierge team will adjust pacing, accommodation category, and every stop to fit your dates, group, and interests — at no extra planning cost.
              </p>
              <Button href="/contact" className="mt-6">
                Request This Itinerary
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory-dim py-20 sm:py-28">
        <div className="container">
          <h3 className="font-serif text-2xl text-ink">More private tours</h3>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {others.map((t) => (
              <TourCard key={t.slug} tour={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
