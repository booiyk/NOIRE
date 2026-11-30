import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealLine } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Sejarah, filosofi desain, dan prinsip kualitas NOIRÉ — rumah mode monokrom yang dibangun di atas pengendalian diri.",
};

const pillars = [
  {
    label: "Identitas",
    title: "Monokrom karena pilihan",
    body: "Hitam, putih, dan abu-abu di antaranya. Palet yang dibatasi memaksa setiap keputusan kembali ke proporsi, berat, dan garis.",
  },
  {
    label: "Desain",
    title: "Editorial, bukan dekoratif",
    body: "Siluet kami meminjam dari fotografi editorial: bahu yang tegas, garis yang panjang, ketiadaan detail yang disengaja.",
  },
  {
    label: "Produksi",
    title: "Dibuat dalam jumlah pendek",
    body: "Edisi kecil yang diproduksi bersama dua atelier yang kami ajak bekerja sejak awal. Tidak ada yang dibuat dalam skala yang memaksa kompromi.",
  },
];

const quality = [
  { number: "01", title: "Bahan lebih dulu", body: "Katun stapel panjang, merino ekstra halus, denim tepi tenun 14 oz. Bahan dipilih sebelum satu garis pun digambar." },
  { number: "02", title: "Konstruksi di atas dekorasi", body: "Jahitan rata, titik tarik dengan jahitan penguat, tepi dibisban. Bagian dalam pakaian sama pentingnya dengan bagian luar." },
  { number: "03", title: "Disiplin warna", body: "Lot pewarna dicocokkan di seluruh koleksi agar potongan dari musim berbeda tetap menjadi satu lemari." },
  { number: "04", title: "Umur panjang lewat desain", body: "Tanpa detail yang mengikuti tren dan membuat pakaian cepat tampak tua. Setiap potongan dirancang tetap tepat selama bertahun-tahun, bukan berbulan-bulan." },
];

export default function AboutPage() {
  return (
    <div className="pt-28 md:pt-32 lg:pt-36">
      {/* Kepala */}
      <section className="mx-auto max-w-[1600px] px-5 pb-14 sm:px-8 lg:px-12">
        <Reveal>
          <p className="label text-ash">Rumah mode — Sejak 2019</p>
          <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2.4rem,7vw,5.6rem)] leading-[0.94]">
            Rumah <span className="italic">Noiré</span>.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="relative h-[52svh] min-h-[320px] w-full overflow-hidden bg-bone">
          <Image
            src="/images/editorial-01.jpg"
            alt="Foto kampanye NOIRÉ dalam monokrom"
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="photo object-cover object-[50%_28%]"
          />
        </div>
      </section>

      {/* Sejarah */}
      <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="label text-ash">Sejarah</p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight">
              Dimulai dengan menghapus.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 text-[0.92rem] leading-relaxed text-ink/60">
            <p>
              NOIRÉ didirikan pada 2019 oleh dua orang yang menghabiskan satu dekade di dua sisi
              industri yang berbeda — satu di produksi, satu di pembuatan citra. Mereka sepakat pada
              satu premis: lemari pakaian tidak membutuhkan lebih banyak, ia membutuhkan keputusan
              yang lebih baik.
            </p>
            <p>
              Koleksi pertama berisi sembilan potongan, semuanya hitam, dibuat bersama satu atelier di
              Portugal utara. Ia terjual habis dengan tenang, tanpa iklan, lewat daftar surel berisi
              empat ratus orang. Tempo itu tidak banyak berubah sejak saat itu.
            </p>
            <p>
              Hari ini rumah ini menjaga dua lini: koleksi tetap berisi esensial yang diterbitkan ulang
              setiap musim tanpa perubahan, dan studi musiman pendek untuk luaran dan rajutan. Tidak ada
              yang diproduksi dalam jumlah yang memaksa kami mengadakan diskon.
            </p>
            <p>
              Namanya merujuk pada rentang nada tempat bentuk menjadi terlihat — titik ketika hitam
              berhenti menjadi ketiadaan dan mulai menjadi pilihan.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Kutipan filosofi */}
      <section id="philosophy" className="bg-bone px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <blockquote className="font-display text-[clamp(1.7rem,4.4vw,3.2rem)] leading-[1.1]">
              “Kami tidak tertarik pada pakaian yang mengumumkan dirinya. Kami tertarik pada pakaian
              yang menguasai ruangan tanpa perlu berbicara.”
            </blockquote>
            <p className="label-sm mt-7 text-ash">Arah kreatif — Catatan studio</p>
          </Reveal>
        </div>
      </section>

      {/* Identitas brand */}
      <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <Reveal>
          <p className="label text-ash">Identitas</p>
          <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight">
            Tiga komitmen yang dijaga.
          </h2>
        </Reveal>

        <RevealLine className="mt-9" />

        <div className="grid gap-10 pt-9 md:grid-cols-3 md:gap-8">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.07}>
              <p className="label-sm text-ash">{pillar.label}</p>
              <h3 className="mt-3 font-display text-[1.45rem] leading-tight">{pillar.title}</h3>
              <p className="mt-3 text-[0.86rem] leading-relaxed text-ink/55">{pillar.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Prinsip kualitas */}
      <section id="quality" className="bg-obsidian px-5 py-20 text-paper sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <Reveal>
                <p className="label text-paper/40">Prinsip kualitas</p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight">
                  Dinilai dari <span className="italic">dalam</span>.
                </h2>
              </Reveal>

              <Reveal delay={0.1} className="mt-9">
                <div className="relative aspect-[4/5] w-full max-w-[380px] overflow-hidden bg-ink">
                  <Image
                    src="/images/editorial-02.jpg"
                    alt="Detail rapat jersey katun pada hanger kayu"
                    fill
                    sizes="(max-width: 1024px) 90vw, 380px"
                    loading="lazy"
                    className="photo object-cover"
                  />
                </div>
                <p className="label-sm mt-3 text-paper/35">Studi detail — berat jersey</p>
              </Reveal>
            </div>

            <div className="lg:pt-10">
              <div className="border-t border-white/15">
                {quality.map((item, index) => (
                  <Reveal key={item.number} delay={index * 0.06}>
                    <div className="grid grid-cols-[auto_1fr] gap-5 border-b border-white/15 py-6 sm:gap-8">
                      <span className="label-sm pt-1 text-paper/35">{item.number}</span>
                      <div>
                        <h3 className="font-display text-[1.35rem] leading-tight text-paper">{item.title}</h3>
                        <p className="mt-2 max-w-[46ch] text-[0.85rem] leading-relaxed text-paper/50">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strip editorial */}
      <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {[
            { src: "/images/editorial-03.jpg", alt: "Rak garmen di atelier" },
            { src: "/images/tee-2.jpg", alt: "Studi kaos esensial" },
            { src: "/images/jacket-1.jpg", alt: "Studi jaket denim" },
          ].map((image, index) => (
            <Reveal key={image.src} delay={index * 0.06} className={index === 2 ? "col-span-2 md:col-span-1" : ""}>
              <div className={`relative overflow-hidden bg-bone ${index === 2 ? "aspect-[16/10] md:aspect-[4/5]" : "aspect-[4/5]"}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                  className="photo object-cover transition-transform duration-[1.4s] ease-editorial hover:scale-[1.04]"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-rule pt-8">
          <p className="max-w-[36ch] font-display text-[1.4rem] leading-tight sm:text-[1.7rem]">
            Mulai dari tempat segalanya dimulai — satu potongan yang dipikirkan.
          </p>
          <Link
            href="/shop"
            className="label inline-flex items-center gap-3 border border-ink px-7 py-4 transition-colors duration-500 hover:bg-ink hover:text-paper"
          >
            Jelajahi koleksi
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
              <path d="M0 5h14.5M10.5 1 15 5l-4.5 4" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
