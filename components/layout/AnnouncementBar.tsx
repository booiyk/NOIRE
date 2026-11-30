"use client";

import { motion } from "framer-motion";

const headlines = [
  "Gratis ongkir di atas Rp 1.500.000",
  "Musim baru — AW26 sudah tersedia",
  "Sedikit, tapi berbeda.",
  "Pengembalian di atelier dalam 30 hari",
];

export function AnnouncementBar({ collapsed }: { collapsed: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: collapsed ? 0 : 34, opacity: collapsed ? 0 : 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden bg-obsidian text-paper"
      aria-hidden={collapsed}
    >
      <div className="flex h-[34px] w-full items-center overflow-hidden">
        <motion.div aria-hidden className="flex w-max shrink-0 animate-marquee items-center">
          {[...headlines, ...headlines, ...headlines, ...headlines].map((headline, index) => (
            <span key={`${headline}-${index}`} className="flex items-center">
              <span className="label whitespace-nowrap px-6">{headline}</span>
              <span aria-hidden className="text-[0.5rem] opacity-40">
                ✦
              </span>
            </span>
          ))}
        </motion.div>
      </div>
      <p className="sr-only">
        Gratis ongkir untuk pesanan di atas Rp 1.500.000. Musim baru AW26 sudah tersedia.
      </p>
    </motion.div>
  );
}
