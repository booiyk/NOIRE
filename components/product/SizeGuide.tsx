"use client";

import { useState } from "react";
import Link from "next/link";
import { Modal } from "@/components/ui/Modal";
import { topSizes } from "@/lib/size-guide";

export function SizeGuide() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="label-sm flex items-center gap-1.5 text-ink/55 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink"
      >
        Panduan ukuran
      </button>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="size-guide-title" className="max-w-[640px] px-4">
        <div className="relative bg-paper p-6 sm:p-9">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Tutup panduan ukuran"
            className="absolute right-5 top-5 p-1 text-ink/40 transition-colors hover:text-ink"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </button>

          <p className="label text-ash">Referensi</p>
          <h2 id="size-guide-title" className="mt-3 font-display text-[1.8rem] leading-tight">
            Panduan ukuran
          </h2>
          <p className="mt-3 text-[0.82rem] leading-relaxed text-ink/55">
            Ukuran dalam sentimeter, diukur datar. Siluet kami sengaja dibuat longgar — ambil ukuran
            biasa Anda untuk potongan yang dimaksud.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr className="border-y border-rule">
                  <th scope="col" className="label-sm py-3 font-normal text-ash">
                    Ukuran
                  </th>
                  <th scope="col" className="label-sm py-3 font-normal text-ash">
                    Dada
                  </th>
                  <th scope="col" className="label-sm py-3 font-normal text-ash">
                    Pinggang
                  </th>
                  <th scope="col" className="label-sm py-3 font-normal text-ash">
                    Panjang
                  </th>
                </tr>
              </thead>
              <tbody>
                {topSizes.map((row) => (
                  <tr key={row.size} className="border-b border-rule/70">
                    <td className="py-3 text-[0.82rem] tracking-[0.14em]">{row.size}</td>
                    <td className="py-3 text-[0.82rem] tabular-nums text-ink/70">{row.chest}</td>
                    <td className="py-3 text-[0.82rem] tabular-nums text-ink/70">{row.waist}</td>
                    <td className="py-3 text-[0.82rem] tabular-nums text-ink/70">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-rule pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.72rem] leading-relaxed text-ash">
              Di antara dua ukuran? Turun satu untuk garis yang lebih rapat, naik satu untuk volume
              yang dimaksud.
            </p>
            <Link
              href="/size-guide"
              onClick={() => setOpen(false)}
              className="label link-line shrink-0 text-ink/60 transition-colors hover:text-ink"
            >
              Panduan ukuran lengkap
            </Link>
          </div>
        </div>
      </Modal>
    </>
  );
}
