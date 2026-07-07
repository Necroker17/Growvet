"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Scroll reveal general: fade-in + 12px hacia arriba. Stagger vía `delay`. */
export default function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.6,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Eyebrow editorial: Plex Mono, mayúsculas, tracking amplio. */
export function Eyebrow({
  children,
  className = "text-sageDeep",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`font-mono text-xs font-medium uppercase tracking-[0.14em] ${className}`}>
      {children}
    </p>
  );
}
