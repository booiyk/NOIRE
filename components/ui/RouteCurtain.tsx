"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Tirai transisi antarhalaman. Tidak muncul pada pemuatan pertama
 * agar konten awal tidak tertutup kilatan gelap.
 */
export function RouteCurtain() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const firstRender = useRef(true);

  useEffect(() => {
    firstRender.current = false;
  }, [pathname]);

  if (reduced || firstRender.current) return null;

  return (
    <motion.div
      key={pathname}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[85] origin-top bg-obsidian"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    />
  );
}
