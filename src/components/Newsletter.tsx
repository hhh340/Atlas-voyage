"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Newsletter({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("success");
    setEmail("");
  }

  const dark = tone === "dark";

  return (
    <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
      <div className="max-w-md">
        <h3 className={clsx("font-serif text-2xl sm:text-3xl", dark ? "text-ivory" : "text-ink")}>
          The Dispatch
        </h3>
        <p className={clsx("mt-3 text-sm leading-relaxed", dark ? "text-ivory/60" : "text-ink/65")}>
          Seasonal itineraries, new destinations, and journeys we&apos;re watching — sent no more than twice a month.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-md" noValidate>
        {status === "success" ? (
          <p
            className={clsx(
              "flex items-center gap-2 rounded-full border px-5 py-3.5 text-sm",
              dark ? "border-gold/40 text-gold-light" : "border-gold/40 text-forest"
            )}
            role="status"
          >
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            You&apos;re on the list. Welcome to the Dispatch.
          </p>
        ) : (
          <div
            className={clsx(
              "flex items-center gap-2 rounded-full border pl-5 pr-1.5 py-1.5 transition-colors focus-within:border-gold",
              dark ? "border-line-dark" : "border-ink/20"
            )}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className={clsx(
                "min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-current/40",
                dark ? "text-ivory placeholder:text-ivory/40" : "text-ink placeholder:text-ink/40"
              )}
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className={clsx(
                "flex size-10 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105",
                dark ? "bg-gold text-ink" : "bg-ink text-ivory"
              )}
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
