import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TourCard from "@/components/cards/TourCard";
import { tours } from "@/lib/data";

export const metadata: Metadata = {
  title: "Private Tours",
  description:
    "Fully planned private tours across the world's most extraordinary regions — refined around your dates, pace, and guest list.",
};

export default function ToursPage() {
  return (
    <>
      <section className="grain relative flex h-[56svh] min-h-[420px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=2400&q=80"
          alt="Solitary acacia tree on the African savannah at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="container relative pb-16 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Ready-Made, Refined For You
          </span>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-5xl sm:text-6xl">Private Tours</h1>
          <p className="mt-5 max-w-xl text-ivory/75">
            Six fully planned journeys, each a starting point rather than a fixed package — every detail can be reshaped around you.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Featured Tours"
            title="A journey, mostly planned — entirely yours."
            description="Group size, pace, and every stop can be adjusted. Consider these a head start, not a fixed itinerary."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {tours.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 2) * 0.1}>
                <TourCard tour={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
