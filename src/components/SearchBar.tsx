"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { destinations } from "@/lib/data";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.countries.some((c) => c.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [query]);

  function goTo(slug: string) {
    setOpen(false);
    setQuery("");
    router.push(`/destinations/${slug}`);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (results[0]) goTo(results[0].slug);
    else router.push("/destinations");
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-xl">
      <div className="flex items-center gap-3 rounded-full border border-ivory/30 bg-ivory/10 px-5 py-2 backdrop-blur-md transition-colors focus-within:border-gold">
        <Search className="size-4 shrink-0 text-ivory/70" aria-hidden="true" />
        <label htmlFor="destination-search" className="sr-only">
          Search destinations or countries
        </label>
        <input
          ref={inputRef}
          id="destination-search"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          placeholder="Search destinations — Japan, Kenya, Greece…"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls="search-results"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-ivory outline-none placeholder:text-ivory/50"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink transition-transform hover:scale-105"
        >
          Search
        </button>
      </div>

      {open && results.length > 0 && (
        <ul
          id="search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-line bg-ivory shadow-xl shadow-ink/10"
        >
          {results.map((d) => (
            <li key={d.slug} role="option" aria-selected="false">
              <button
                type="button"
                onMouseDown={() => goTo(d.slug)}
                className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm text-ink transition-colors hover:bg-ivory-dim"
              >
                <span className="font-medium">{d.name}</span>
                <span className="text-xs text-ink/50">{d.countries.slice(0, 3).join(", ")}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
