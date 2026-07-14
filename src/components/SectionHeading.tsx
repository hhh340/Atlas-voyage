import clsx from "clsx";
import Reveal from "@/components/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  size = "md",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  size?: "md" | "lg";
}) {
  return (
    <div
      className={clsx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={clsx(
              "mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em]",
              tone === "dark" ? "text-gold" : "text-gold-light"
            )}
          >
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={clsx(
            "text-balance font-serif",
            size === "lg" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl",
            tone === "dark" ? "text-ink" : "text-ivory"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={clsx(
              "mt-5 text-balance text-base leading-relaxed sm:text-lg",
              tone === "dark" ? "text-ink/70" : "text-ivory/75"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
