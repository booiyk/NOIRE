"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

export function Campaign() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-obsidian text-paper">
      <div className="relative h-[78svh] min-h-[520px] w-full overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-[-8%]">
          <Image
            src="/images/editorial-01.jpg"
            alt="Kampanye NOIRÉ — sosok berluaran di alun-alun kota"
            fill
            sizes="100vw"
            loading="lazy"
            className="photo object-cover object-[50%_30%] opacity-90"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent" />

        <div className="absolute inset-0 mx-auto flex max-w-[1600px] flex-col justify-end px-5 pb-14 sm:px-8 lg:px-12 lg:pb-20">
          <Reveal>
            <p className="label text-paper/75">Kampanye — Bentuk yang Tenang</p>
            <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.2rem,6vw,4.8rem)] leading-[0.98]">
              Tidak ada yang <span className="italic">meminta</span> perhatian.
            </h2>
            <p className="mt-6 max-w-[44ch] text-[0.9rem] leading-relaxed text-paper/70">
              Difoto dalam satu sore, dalam satu nada. Luaran kami dibuat untuk dipakai hidup — dan
              tampak lebih baik setelahnya.
            </p>
            <Link
              href="/shop?category=jackets"
              className="label mt-9 inline-flex items-center gap-3 border border-paper/40 px-7 py-4 text-paper transition-colors duration-500 hover:bg-paper hover:text-ink"
            >
              Belanja luaran
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
                <path d="M0 5h14.5M10.5 1 15 5l-4.5 4" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </Link>
          </Reveal>
        </div>

        <div className="absolute right-5 top-6 hidden lg:block lg:right-12">
          <p className="label-sm bg-obsidian/45 px-3 py-2 text-paper/85 backdrop-blur-sm">
            Kampanye 01 / AW26
          </p>
        </div>
      </div>
    </section>
  );
}
