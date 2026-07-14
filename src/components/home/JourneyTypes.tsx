import Link from "next/link";
import { Briefcase, Heart, Mountain, Users } from "lucide-react";
import Reveal from "@/components/Reveal";

const types = [
  {
    icon: Mountain,
    title: "Adventure Travel",
    description: "Glacier treks, high-altitude summits, and expeditions guided by those who've made the routes their life's work.",
    href: "/experiences/adventure",
  },
  {
    icon: Users,
    title: "Family Holidays",
    description: "Multi-generational itineraries paced for every age, from safari cubs to grandparents.",
    href: "/experiences",
  },
  {
    icon: Heart,
    title: "Honeymoons",
    description: "Overwater villas, private sunsets, and a pace built entirely around the two of you.",
    href: "/experiences/beach",
  },
  {
    icon: Briefcase,
    title: "Business Travel",
    description: "Seamless private transfers and stays for executives whose time is the real luxury.",
    href: "/experiences/private-jets",
  },
];

export default function JourneyTypes() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {types.map((t, i) => (
        <Reveal key={t.title} delay={i * 0.08}>
          <Link
            href={t.href}
            className="group flex h-full flex-col rounded-2xl border border-line bg-ivory p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-xl hover:shadow-ink/5"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-forest/8 text-forest transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
              <t.icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-serif text-xl text-ink">{t.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{t.description}</p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
