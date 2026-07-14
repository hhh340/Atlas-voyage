import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import Accordion from "@/components/Accordion";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { faqCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about booking, travel planning, payments, and support during your journey with Atlas Voyage.",
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((cat) =>
      cat.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="grain relative flex h-[46svh] min-h-[360px] w-full items-end overflow-hidden bg-ink text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2400&q=70"
          alt="Sunrise view of the Taj Mahal through a sandstone archway"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="container relative pb-16 pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">Good To Know</span>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-5xl sm:text-6xl">Frequently Asked Questions</h1>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="FAQ" title="Everything you need to know before you go." />

          <div className="mt-14 space-y-16">
            {faqCategories.map((cat, i) => (
              <Reveal key={cat.category} delay={i * 0.05}>
                <h2 className="mb-2 font-serif text-2xl text-ink">{cat.category}</h2>
                <Accordion items={cat.items} />
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start gap-6 rounded-2xl border border-line bg-ivory-dim/60 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="font-serif text-xl text-ink sm:text-2xl">Still have a question?</h2>
              <p className="mt-2 text-sm text-ink/65">Our concierge team is available around the clock for travelers, and during business hours for everyone else.</p>
            </div>
            <Button href="/contact" className="shrink-0">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
