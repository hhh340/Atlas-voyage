"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Compass } from "lucide-react";
import clsx from "clsx";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        solid ? "bg-ivory/95 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur" : "bg-transparent"
      )}
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="container flex h-20 items-center justify-between lg:h-24">
        <Link
          href="/"
          className={clsx(
            "flex items-center gap-2 font-serif text-xl tracking-wide transition-colors duration-500 sm:text-2xl",
            solid ? "text-ink" : "text-ivory"
          )}
        >
          <Compass className="size-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
          {site.shortName}
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "link-underline text-sm font-medium tracking-wide transition-colors duration-500",
                solid ? "text-ink/80 hover:text-ink" : "text-ivory/85 hover:text-ivory"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/contact"
            className={clsx(
              "rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-500",
              solid
                ? "border-ink/20 text-ink hover:bg-ink hover:text-ivory"
                : "border-ivory/40 text-ivory hover:bg-ivory hover:text-ink"
            )}
          >
            Plan a Journey
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className={clsx(
            "-mr-2 flex size-11 items-center justify-center rounded-full transition-colors lg:hidden",
            solid ? "text-ink" : "text-ivory"
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-ivory lg:hidden"
          >
            <nav className="container flex flex-col gap-1 pb-8 pt-2" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-line py-4 font-serif text-2xl text-ink"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/faq"
                className="border-b border-line py-4 font-serif text-2xl text-ink"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3.5 text-sm font-medium tracking-wide text-ivory"
              >
                Plan a Journey
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
