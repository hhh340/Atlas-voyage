import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ExperienceCard from "@/components/cards/ExperienceCard";
import { experiences } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Nine categories of luxury travel — safari, ski, luxury resorts, beach, city breaks, cruises, private jets, yachts, and adventure.",
};

export default function ExperiencesPage() {
  return (
    <>
      <section className="grain relative flex h-[56svh] min-h-[420px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2400&q=80"
          alt="Infinity pool overlooking the ocean at a tropical resort"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="container relative pb-16 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            How To Travel
          </span>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-5xl sm:text-6xl">Experiences</h1>
          <p className="mt-5 max-w-xl text-ivory/75">
            Nine ways to travel, each with its own pace, guiding philosophy, and hand-picked partners.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Choose Your Style"
            title="Every journey has a shape."
            description="Whether it's the hush of a private safari camp or the speed of a jet between capitals, each experience below is built by specialists in that exact kind of travel."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {experiences.map((e, i) => (
              <Reveal key={e.slug} delay={(i % 3) * 0.08}>
                <ExperienceCard experience={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
