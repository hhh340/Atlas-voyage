"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SearchBar from "@/components/SearchBar";

export default function Hero() {
  return (
    <section className="grain relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-ink text-ivory">
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2400&q=80"
          alt="Wooden boat crossing a still alpine lake surrounded by mountains"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-ink/20" />

      <div className="container relative z-10 flex flex-col gap-8 pb-24 pt-40 sm:pb-28 lg:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold-light"
        >
          <span className="h-px w-10 bg-gold-light" aria-hidden="true" />
          Atlas Voyage — Private Travel Atelier
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="max-w-4xl text-balance font-serif text-5xl leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          Travel Beyond Expectations.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="max-w-lg text-balance text-base leading-relaxed text-ivory/75 sm:text-lg"
        >
          Bespoke itineraries and private journeys to the world&apos;s most extraordinary places — planned by a team who has actually been there.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.75 }}
        >
          <SearchBar />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-8 right-6 hidden flex-col items-center gap-2 text-ivory/60 sm:right-10 md:flex"
        aria-hidden="true"
      >
        <span className="text-[11px] uppercase tracking-[0.2em] [writing-mode:vertical-rl]">Scroll</span>
        <ChevronDown className="size-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
