import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Guide } from "@/lib/data";

export default function GuideCard({ guide, featured = false }: { guide: Guide; featured?: boolean }) {
  return (
    <Link href={`/travel-guides/${guide.slug}`} className="group block">
      <div
        className={`relative overflow-hidden rounded-2xl ${
          featured ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={guide.hero}
          alt={guide.title}
          fill
          sizes={featured ? "(min-width: 1024px) 60vw, 90vw" : "(min-width: 1024px) 30vw, 90vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink backdrop-blur">
          {guide.category}
        </span>
      </div>
      <div className="mt-5">
        <h3
          className={`font-serif text-ink transition-colors group-hover:text-forest ${
            featured ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          {guide.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">{guide.excerpt}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink/50">
          {guide.readTime}
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
