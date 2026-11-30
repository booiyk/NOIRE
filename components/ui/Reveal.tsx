"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

/**
 * Membungkus konten dengan animasi masuk saat elemen terlihat di viewport.
 * Menghormati prefers-reduced-motion: konten langsung tampil tanpa translasi.
 */
export function Reveal({ children, className, delay = 0, y = 28, once = true }: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.95, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Garis horizontal yang tumbuh dari kiri saat terlihat. */
export function RevealLine({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={`h-px w-full bg-rule ${className}`} />;
  }

  return (
    <motion.div
      className={`h-px w-full origin-left bg-rule ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.2, ease: EASE }}
    />
  );
}
