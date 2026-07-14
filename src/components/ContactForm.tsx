"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const travelInterests = [
  "Luxury Experiences",
  "Private Tours",
  "Adventure Travel",
  "Family Holidays",
  "Honeymoons",
  "Business Travel",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    const nextErrors: Record<string, string> = {};
    if (name.length < 2) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (message.length < 10) nextErrors.message = "Tell us a little more about your journey.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    window.setTimeout(() => setStatus("success"), 900);
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-ivory-dim/60 p-8 sm:p-10" role="status">
        <CheckCircle2 className="size-9 text-gold" aria-hidden="true" />
        <h3 className="font-serif text-2xl text-ink">Thank you — your message is on its way.</h3>
        <p className="max-w-md text-sm leading-relaxed text-ink/65">
          A member of our concierge team will reach out within one business day to begin shaping your journey.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" name="name" error={errors.name} autoComplete="name" />
        <Field label="Email address" name="email" type="email" error={errors.email} autoComplete="email" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
        <div>
          <label htmlFor="interest" className="mb-2 block text-sm font-medium text-ink">
            Travel interest
          </label>
          <select
            id="interest"
            name="interest"
            defaultValue=""
            className="w-full rounded-lg border border-ink/20 bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold"
          >
            <option value="" disabled>
              Select an interest
            </option>
            {travelInterests.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
          Tell us about your journey
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Destinations you're considering, travel dates, group size, special occasions…"
          className="w-full resize-none rounded-lg border border-ink/20 bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold"
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-xs text-terracotta">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-ivory transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="w-full rounded-lg border border-ink/20 bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold"
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-xs text-terracotta">
          {error}
        </p>
      )}
    </div>
  );
}
