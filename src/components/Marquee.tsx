const phrases = [
  "Bespoke Itineraries",
  "Private Guides",
  "Curated Access",
  "24/7 Concierge",
  "Small-Group Journeys",
  "Trusted Since 2011",
];

export default function Marquee() {
  const items = [...phrases, ...phrases];
  return (
    <div className="overflow-hidden border-y border-line-dark py-5" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10">
        {items.map((p, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-serif text-lg text-ivory/70 sm:text-xl">{p}</span>
            <span className="size-1.5 rounded-full bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
