import Image from "next/image";
import { Reveal, RevealLine } from "@/components/ui/Reveal";

const principles = [
  {
    number: "01",
    title: "Kurangi sebelum merancang",
    body: "Setiap jahitan, saku, dan label harus bisa dipertanggungjawabkan. Yang tersisa adalah yang benar-benar dibutuhkan pakaian itu.",
  },
  {
    number: "02",
    title: "Bahan sebelum siluet",
    body: "Kami memilih kain lebih dulu. Potongan mengikuti cara kain itu jatuh, bukan sebaliknya.",
  },
  {
    number: "03",
    title: "Edisi kecil",
    body: "Diproduksi dalam jumlah pendek agar tidak ada yang dibuat untuk dibuang. Lebih sedikit potongan, dipakai jauh lebih lama.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="bg-bone px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="label text-ash">Filosofi</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02]">
              Sedikit, tapi <span className="italic">berbeda</span>.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-[42ch] text-[0.92rem] leading-relaxed text-ink/60">
              NOIRÉ dimulai dari satu pengamatan sederhana: sebagian besar lemari penuh, tetapi tetap
              terasa kurang. Kami membangun kebalikannya — satu set potongan kecil yang dipikirkan
              matang, yang menyusun dirinya menjadi satu kesatuan. Monokrom karena pilihan, bukan tren.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="mt-10">
            <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-paper">
              <Image
                src="/images/editorial-03.jpg"
                alt="Garmen tersusun di rak atelier"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                loading="lazy"
                className="photo object-cover"
              />
            </div>
            <p className="label-sm mt-3 text-ash">Arsip atelier — studi rak</p>
          </Reveal>
        </div>

        <div className="lg:pt-16">
          <RevealLine />
          <ul className="mt-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 0.07}>
                <li className="grid grid-cols-[auto_1fr] gap-5 border-b border-rule py-7 sm:gap-8">
                  <span className="label-sm pt-1.5 text-ash">{principle.number}</span>
                  <div>
                    <h3 className="font-display text-[1.45rem] leading-tight sm:text-[1.7rem]">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 max-w-[46ch] text-[0.875rem] leading-relaxed text-ink/55">
                      {principle.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.12}>
            <blockquote className="mt-12 max-w-[26ch] font-display text-[clamp(1.4rem,3vw,2.1rem)] italic leading-tight text-ink/80">
              “Sebuah pakaian seharusnya selesai sebelum ia dihias.”
            </blockquote>
            <p className="label-sm mt-4 text-ash">— Catatan studio, 2019</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
