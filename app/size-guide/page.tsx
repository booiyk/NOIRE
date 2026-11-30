import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, RevealLine } from "@/components/ui/Reveal";
import { bottomSizes, measuringNotes, topSizes } from "@/lib/size-guide";

export const metadata: Metadata = {
  title: "Panduan ukuran",
  description:
    "Ukuran untuk setiap siluet NOIRÉ, dalam sentimeter, diukur datar — serta cara mengukur diri dengan benar.",
};

function TopTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[360px] table-fixed border-collapse text-left">
        <caption className="label mb-4 text-left text-ash">
          Atasan — kaos, kemeja, rajutan, luaran
        </caption>
        <thead>
          <tr className="border-y border-rule">
            <th scope="col" className="w-1/4 py-3 label-sm font-normal text-ash">
              Ukuran
            </th>
            <th scope="col" className="w-1/4 py-3 label-sm font-normal text-ash">
              Dada
            </th>
            <th scope="col" className="w-1/4 py-3 label-sm font-normal text-ash">
              Pinggang
            </th>
            <th scope="col" className="w-1/4 py-3 label-sm font-normal text-ash">
              Panjang
            </th>
          </tr>
        </thead>
        <tbody>
          {topSizes.map((row) => (
            <tr key={row.size} className="border-b border-rule/70">
              <td className="py-3 text-[0.85rem] tracking-[0.14em]">{row.size}</td>
              <td className="py-3 text-[0.85rem] tabular-nums text-ink/70">{row.chest}</td>
              <td className="py-3 text-[0.85rem] tabular-nums text-ink/70">{row.waist}</td>
              <td className="py-3 text-[0.85rem] tabular-nums text-ink/70">{row.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BottomTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[360px] table-fixed border-collapse text-left">
        <caption className="label mb-4 text-left text-ash">Bawahan — berjahit rapi dan longgar</caption>
        <thead>
          <tr className="border-y border-rule">
            <th scope="col" className="w-1/4 py-3 label-sm font-normal text-ash">
              Ukuran
            </th>
            <th scope="col" className="w-1/4 py-3 label-sm font-normal text-ash">
              Pinggang
            </th>
            <th scope="col" className="w-1/4 py-3 label-sm font-normal text-ash">
              Pinggul
            </th>
            <th scope="col" className="w-1/4 py-3 label-sm font-normal text-ash">
              Panjang kaki
            </th>
          </tr>
        </thead>
        <tbody>
          {bottomSizes.map((row) => (
            <tr key={row.size} className="border-b border-rule/70">
              <td className="py-3 text-[0.85rem] tracking-[0.14em]">{row.size}</td>
              <td className="py-3 text-[0.85rem] tabular-nums text-ink/70">{row.waist}</td>
              <td className="py-3 text-[0.85rem] tabular-nums text-ink/70">{row.hip}</td>
              <td className="py-3 text-[0.85rem] tabular-nums text-ink/70">{row.inseam}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SizeGuidePage() {
  return (
    <div className="pt-28 md:pt-32 lg:pt-36">
      <section className="mx-auto max-w-[1600px] px-5 pb-6 sm:px-8 lg:px-12">
        <Reveal>
          <p className="label text-ash">Referensi</p>
          <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2.3rem,6vw,4.6rem)] leading-[0.96]">
            Ukuran, diukur <span className="italic">jujur</span>.
          </h1>
          <p className="mt-6 max-w-[56ch] text-[0.92rem] leading-relaxed text-ink/60">
            Setiap ukuran di bawah ini dalam sentimeter dan diambil dalam posisi datar, dari jahitan ke
            jahitan. Siluet kami sengaja dibuat longgar — ambil ukuran biasa Anda untuk potongan yang
            dimaksud, atau turun satu untuk garis yang lebih rapat.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 lg:px-12">
        <RevealLine />

        <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <TopTable />
            <p className="mt-5 text-[0.75rem] leading-relaxed text-ash">
              Dada dan pinggang adalah ukuran badan dengan kelonggaran yang sudah termasuk. Panjang
              adalah panjang pakaian, bukan panjang badan.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <BottomTable />
            <p className="mt-5 text-[0.75rem] leading-relaxed text-ash">
              Celana kami duduk di pinggang alami. Pengerutan bawah gratis di atelier Jakarta — tulis
              kepada kami dengan nomor pesanan Anda.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 border-t border-rule pt-10 lg:grid-cols-[0.32fr_1fr] lg:gap-20">
          <Reveal>
            <p className="label text-ash">Cara mengukur</p>
            <h2 className="mt-4 max-w-[22ch] font-display text-[clamp(1.6rem,3vw,2.3rem)] leading-tight text-balance">
              Gunakan pita lembut, dan berdiri <span className="italic">tenang</span>.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="space-y-3">
              {measuringNotes.map((note) => {
                const [label, ...rest] = note.split(" — ");
                return (
                  <li key={note} className="flex gap-3 text-[0.9rem] leading-relaxed text-ink/60">
                    <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-ink/30" />
                    <span>
                      <span className="text-ink">{label}</span> — {rest.join(" — ")}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="label border border-ink px-7 py-3.5 transition-colors duration-500 hover:bg-ink hover:text-paper"
              >
                Jelajahi koleksi
              </Link>
              <Link
                href="/contact"
                className="label border border-rule px-7 py-3.5 transition-colors duration-500 hover:border-ink"
              >
                Tanya layanan klien
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
