"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const LETTERS = ["N", "O", "I", "R", "É"];

/**
 * Layar pembuka singkat. Hanya tampil sekali per sesi.
 */
export function Preloader() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem("noire.preloaded") === "1") return;
    if (reduced) {
      window.sessionStorage.setItem("noire.preloaded", "1");
      return;
    }

    setVisible(true);
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem("noire.preloaded", "1");
      document.body.style.overflow = "";
    }, 1700);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian text-paper"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center">
            <div className="flex overflow-hidden">
              {LETTERS.map((letter, index) => (
                <motion.span
                  key={letter}
                  className="font-display text-[2.6rem] leading-none tracking-[0.2em] sm:text-[3.4rem]"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            <motion.div
              className="mt-7 h-px bg-white/25"
              initial={{ width: 0 }}
              animate={{ width: 150 }}
              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            />
            <motion.p
              className="label mt-5 text-paper/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55 }}
            >
              Sedikit, tapi berbeda.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
