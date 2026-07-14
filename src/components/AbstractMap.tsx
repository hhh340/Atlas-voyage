"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import type { MapPin as MapPinType } from "@/lib/data";

export default function AbstractMap({ pins, name }: { pins: MapPinType[]; name: string }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-ivory-dim sm:aspect-[16/10]">
      <svg
        className="absolute inset-0 h-full w-full opacity-70"
        aria-hidden="true"
        role="presentation"
      >
        <defs>
          <pattern id="atlas-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" className="fill-sand" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#atlas-dots)" />
      </svg>

      <div className="absolute inset-6 rounded-xl border border-dashed border-gold/30 sm:inset-10" aria-hidden="true" />

      {pins.map((pin, i) => (
        <button
          key={pin.label}
          type="button"
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onMouseLeave={() => setActive((a) => (a === i ? null : a))}
          onBlur={() => setActive((a) => (a === i ? null : a))}
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          className="group absolute -translate-x-1/2 -translate-y-full pb-2"
          aria-label={`${pin.label}, ${name}`}
        >
          <span
            className={`pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-medium text-ivory transition-opacity duration-200 ${
              active === i ? "opacity-100" : "opacity-0"
            }`}
          >
            {pin.label}
          </span>
          <MapPin
            className={`size-6 text-terracotta drop-shadow transition-transform duration-300 ${
              active === i ? "scale-125 text-gold" : ""
            }`}
            fill="currentColor"
            fillOpacity={0.15}
            strokeWidth={1.75}
          />
        </button>
      ))}

      <span className="absolute bottom-4 left-4 rounded-full bg-ivory/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink/60 backdrop-blur">
        Featured stops · {name}
      </span>
    </div>
  );
}
