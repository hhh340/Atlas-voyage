"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp } from "@/lib/motion";

export default function Reveal({
  children,
  as = "div",
  delay = 0,
  variants = fadeUp,
  className,
  once = true,
}: {
  children: ReactNode;
  as?: "div" | "span" | "li";
  delay?: number;
  variants?: Variants;
  className?: string;
  once?: boolean;
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-80px" }}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
