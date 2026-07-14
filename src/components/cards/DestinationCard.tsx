import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/lib/data";

export default function DestinationCard({
  destination,
  priority = false,
}: {
  destination: Destination;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-ink"
    >
      <Image
        src={destination.hero}
        alt={`${destination.name} — ${destination.tagline}`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
          {destination.countries.length} Countries
        </span>
        <h3 className="font-serif text-2xl text-ivory">{destination.name}</h3>
        <p className="line-clamp-2 max-h-0 overflow-hidden text-sm text-ivory/75 opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-100">
          {destination.tagline}
        </p>
        <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-ivory">
          Explore
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
