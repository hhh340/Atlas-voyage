import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Users } from "lucide-react";
import type { Tour } from "@/lib/data";

export default function TourCard({ tour }: { tour: Tour }) {
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-line bg-ivory transition-shadow duration-500 hover:shadow-xl hover:shadow-ink/5 sm:grid-cols-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
        <Image
          src={tour.hero}
          alt={tour.name}
          fill
          sizes="(min-width: 640px) 40vw, 90vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
      </div>
      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            {tour.region}
          </span>
          <h3 className="mt-2 font-serif text-2xl text-ink">{tour.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/65">{tour.summary}</p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink/55">
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" /> {tour.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="size-3.5" /> {tour.groupSize}
          </span>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <span className="text-sm font-medium text-ink">
            From <span className="text-gold">{tour.priceFrom}</span>
          </span>
          <span className="flex items-center gap-1.5 text-sm font-medium text-ink">
            View itinerary
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
