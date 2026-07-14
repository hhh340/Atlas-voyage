import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import DestinationCard from "@/components/cards/DestinationCard";
import { destinations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore Atlas Voyage's curated destinations across Europe, Asia, the Middle East, Africa, North America, South America, and Australia & the Pacific.",
};

export default function DestinationsPage() {
  return (
    <>
      <section className="grain relative flex h-[56svh] min-h-[420px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1414609245224-afa02bfb3fda?auto=format&fit=crop&w=2400&q=80"
          alt="Sun setting over the open ocean"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="container relative pb-16 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Where To
          </span>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-5xl sm:text-6xl">Destinations</h1>
          <p className="mt-5 max-w-xl text-ivory/75">
            Seven regions, each shaped by specialists who live and breathe them. Choose a region to explore itineraries, highlights, and travel tips.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="All Regions"
            title="Find your next chapter."
            description="Every destination below opens onto sample itineraries, seasonal guidance, and the on-the-ground details our concierge team has gathered over fourteen years."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.08}>
                <DestinationCard destination={d} priority={i < 3} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
