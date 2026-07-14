import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Experience } from "@/lib/data";

export default function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Link
      href={`/experiences/${experience.slug}`}
      className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl bg-ink sm:aspect-square"
    >
      <Image
        src={experience.hero}
        alt={experience.name}
        fill
        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
      <div className="relative flex items-end justify-between gap-3 p-5">
        <h3 className="font-serif text-xl text-ivory">{experience.name}</h3>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}
