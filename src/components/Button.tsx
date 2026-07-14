import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "outline-light" | "outline-dark";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-ivory hover:bg-forest-deep border border-ink",
  ghost: "bg-transparent text-ink hover:opacity-70",
  "outline-light":
    "border border-ivory/40 text-ivory hover:bg-ivory hover:text-ink",
  "outline-dark":
    "border border-ink/25 text-ink hover:bg-ink hover:text-ivory",
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon = true,
  className,
  ...props
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
  [key: string]: unknown;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
      {icon && (
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
