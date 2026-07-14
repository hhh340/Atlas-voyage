import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import GuideCard from "@/components/cards/GuideCard";
import { guides } from "@/lib/data";

export const metadata: Metadata = {
  title: "Travel Guides",
  description:
    "Field notes from our travel specialists — season guides, packing advice, and destination insight from Atlas Voyage.",
};

export default function TravelGuidesPage() {
  const [featured, ...rest] = guides;

  return (
    <>
      <section className="grain relative flex h-[56svh] min-h-[420px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2400&q=80"
          alt="Snow-capped peaks rising above a sea of clouds at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="container relative pb-16 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            The Journal
          </span>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-5xl sm:text-6xl">Travel Guides</h1>
          <p className="mt-5 max-w-xl text-ivory/75">
            Season guides, packing advice, and the details that make the difference between a good trip and an exceptional one.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="Latest" title="From our travel specialists." />

          <div className="mt-12">
            <Reveal>
              <GuideCard guide={featured} featured />
            </Reveal>
          </div>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {rest.map((g, i) => (
              <Reveal key={g.slug} delay={(i % 3) * 0.08}>
                <GuideCard guide={g} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
