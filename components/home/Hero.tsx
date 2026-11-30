"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { TshirtViewer } from "@/components/three/tshirt/TshirtViewer";
import { HERO_TSHIRT, type HeroMode } from "@/components/three/tshirt/hero-config";
import { EASE } from "@/lib/motion";

const words = ["BENTUK", "MENGIKUTI"];

export function Hero() {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<HeroMode>("walk");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const objectY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 30]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.15]);

  return (
    <section ref={sectionRef} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-bone pt-28 md:pt-32 lg:pt-36">
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 items-center gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:px-12 lg:pb-24">
        {/* Kolom teks */}
        <motion.div style={{ y: textY, opacity: fade }} className="order-2 lg:order-1">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-ink/40" />
            <p className="label text-ink/50">Musim Gugur / Dingin 2026 — Koleksi 01</p>
          </div>

          <h1 className="mt-7 font-display text-[clamp(2.9rem,8.6vw,6.6rem)] font-light leading-[0.9] tracking-[-0.02em]">
            {words.map((word, index) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduced ? undefined : { y: "108%" }}
                  animate={reduced ? undefined : { y: "0%" }}
                  transition={{ duration: 1.05, ease: EASE, delay: 0.12 + index * 0.09 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <motion.span
                className="block italic"
                initial={reduced ? undefined : { y: "108%" }}
                animate={reduced ? undefined : { y: "0%" }}
                transition={{ duration: 1.05, ease: EASE, delay: 0.3 }}
              >
                Identitas.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            className="mt-8 max-w-[34ch] text-[0.95rem] leading-relaxed text-ink/60"
          >
            Esensial masa kini. Ekspresi yang tak lekang waktu.
          </motion.p>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.68 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <Link
              href="/shop"
              className="label group relative inline-flex items-center gap-3 overflow-hidden border border-ink px-8 py-4 text-ink transition-colors duration-500 hover:text-paper"
            >
              <span className="absolute inset-0 -translate-y-full bg-ink transition-transform duration-500 ease-editorial group-hover:translate-y-0" />
              <span className="relative">Jelajahi koleksi</span>
              <svg
                className="relative"
                width="16"
                height="10"
                viewBox="0 0 16 10"
                fill="none"
                aria-hidden
              >
                <path d="M0 5h14.5M10.5 1 15 5l-4.5 4" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </Link>

            <Link href="/about" className="label link-line text-ink/55 transition-colors hover:text-ink">
              Rumah mode Noiré
            </Link>
          </motion.div>
        </motion.div>

        {/* Kolom objek 3D */}
        <motion.div style={{ y: objectY }} className="order-1 lg:order-2">
          <div className="relative">
            <TshirtViewer
              mode={mode}
              fallbackImage="/images/tee-2.jpg"
              fallbackAlt="Kaos hitam NOIRÉ dalam monokrom"
              className="h-[46svh] w-full min-h-[300px] sm:h-[52svh] lg:h-[68vh] lg:min-h-[500px]"
            />
            <p className="label-sm absolute right-4 top-4 text-ink/35">Objek 01 — Kaos Esensial</p>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {(Object.keys(HERO_TSHIRT.modes) as HeroMode[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                aria-pressed={mode === key}
                className={`label-sm border px-3 py-2.5 transition-colors duration-500 ${
                  mode === key
                    ? "border-ink bg-ink text-paper"
                    : "border-rule text-ink/55 hover:border-ink hover:text-ink"
                }`}
              >
                {HERO_TSHIRT.modes[key].label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bilah meta bawah */}
      <div className="border-t border-rule">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 divide-x divide-rule px-5 sm:px-8 md:grid-cols-4 lg:px-12">
          {[
            ["Gratis ongkir", "Di atas Rp 1.500.000"],
            ["Edisi terbatas", "Jumlah bernomor"],
            ["Pengembalian di atelier", "Dalam 30 hari"],
            ["Didesain di", "Jakarta · Paris"],
          ].map(([title, detail]) => (
            <div key={title} className="px-4 py-5 first:pl-0">
              <p className="label-sm min-h-[1.15rem] text-ink/40">{title}</p>
              <p className="mt-1.5 text-[0.78rem] text-ink/70">{detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Petunjuk gulir */}
      <div className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 lg:block">
        <motion.div
          animate={reduced ? undefined : { y: [0, 9, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="label-sm text-ink/30">Gulir</span>
          <span className="h-8 w-px bg-ink/20" />
        </motion.div>
      </div>
    </section>
  );
}
