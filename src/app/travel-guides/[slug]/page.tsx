import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, User } from "lucide-react";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import GuideCard from "@/components/cards/GuideCard";
import { guides } from "@/lib/data";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.excerpt,
    openGraph: { title: guide.title, description: guide.excerpt, images: [{ url: guide.hero }] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const related = guides.filter((g) => g.slug !== guide.slug).slice(0, 2);
  const formattedDate = new Date(guide.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <article>
        <section className="grain relative flex h-[64svh] min-h-[460px] w-full items-end overflow-hidden bg-ink text-ivory">
          <Image src={guide.hero} alt={guide.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
          <div className="container relative pb-16 pt-40">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
              {guide.category}
            </span>
            <h1 className="mt-4 max-w-2xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {guide.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ivory/70">
              <span className="flex items-center gap-1.5">
                <User className="size-3.5" /> {guide.author}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5" /> {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" /> {guide.readTime}
              </span>
            </div>
          </div>
        </section>

        <section className="bg-ivory py-20 sm:py-28">
          <div className="container">
            <div className="mx-auto max-w-2xl space-y-6">
              {guide.content.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <p className="text-balance text-base leading-relaxed text-ink/75 sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mx-auto mt-16 flex max-w-2xl flex-col items-start gap-6 rounded-2xl border border-line bg-ivory-dim/60 p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-xl text-ink">Ready to plan your own journey?</h2>
                <p className="mt-1 text-sm text-ink/60">Our concierge team turns inspiration into an itinerary.</p>
              </div>
              <Button href="/contact" className="shrink-0">
                Plan My Journey
              </Button>
            </div>
          </div>
        </section>
      </article>

      <section className="bg-ivory-dim py-20 sm:py-28">
        <div className="container">
          <h3 className="font-serif text-2xl text-ink">Related reading</h3>
          <div className="mt-8 grid gap-10 sm:grid-cols-2">
            {related.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
