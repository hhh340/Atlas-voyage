import { CloudRain, Snowflake, Sprout, Sun } from "lucide-react";
import type { Destination } from "@/lib/data";

const iconFor = (season: string) => {
  const s = season.toLowerCase();
  if (s.includes("winter") || s.includes("snow")) return Snowflake;
  if (s.includes("rain") || s.includes("wet")) return CloudRain;
  if (s.includes("spring") || s.includes("calving") || s.includes("shoulder")) return Sprout;
  return Sun;
};

export default function WeatherWidget({ seasons }: { seasons: Destination["seasons"] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {seasons.map((s) => {
        const Icon = iconFor(s.season);
        return (
          <div
            key={`${s.season}-${s.months}`}
            className="rounded-2xl border border-line bg-ivory p-5 transition-shadow hover:shadow-lg hover:shadow-ink/5"
          >
            <Icon className="size-5 text-gold" aria-hidden="true" />
            <p className="mt-3 font-serif text-lg text-ink">{s.season}</p>
            <p className="text-xs uppercase tracking-wide text-ink/45">{s.months}</p>
            <p className="mt-3 text-xl font-medium text-ink">{s.tempC}</p>
            <p className="mt-2 text-xs leading-relaxed text-ink/60">{s.note}</p>
          </div>
        );
      })}
    </div>
  );
}
