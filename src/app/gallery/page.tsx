import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual journey through Atlas Voyage's destinations — safari, beach, mountains, cities, and yachts.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="grain relative flex h-[56svh] min-h-[420px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=2400&q=80"
          alt="Luxury motor yacht cruising along the coast"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="container relative pb-16 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            In Frame
          </span>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-5xl sm:text-6xl">Gallery</h1>
          <p className="mt-5 max-w-xl text-ivory/75">
            A visual record of the places we send our travelers — filter by category to explore.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="Browse" title="Moments from the field." />
          <div className="mt-12">
            <GalleryGrid />
          </div>
        </div>
      </section>
    </>
  );
}
