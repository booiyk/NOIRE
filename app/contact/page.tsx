import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, RevealLine } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Layanan klien, pertanyaan media, dan kontak studio NOIRÉ.",
};

const faqs = [
  {
    question: "Berapa lama pengiriman memakan waktu?",
    answer:
      "Pesanan dikirim dalam 48 jam dari studio Jakarta. Pengiriman dalam negeri memakan 2–4 hari kerja; pengiriman internasional 5–10 hari kerja tergantung negara tujuan.",
  },
  {
    question: "Bagaimana kebijakan pengembalian?",
    answer:
      "Potongan yang belum dipakai dan masih memiliki label dapat dikembalikan dalam 30 hari setelah diterima. Pengembalian gratis di dalam Indonesia; pengembalian internasional menjadi tanggung jawab klien.",
  },
  {
    question: "Bagaimana cara merawat potongan NOIRÉ?",
    answer:
      "Cuci dengan air dingin, balik sisi dalam, lalu keringkan dengan dibentangkan atau di tempat teduh. Rajutan sebaiknya disimpan dengan dilipat, bukan digantung. Instruksi lengkap ada di setiap halaman produk.",
  },
  {
    question: "Apakah ukuran yang habis diisi ulang?",
    answer:
      "Potongan koleksi tetap diisi ulang setiap musim. Studi musiman diproduksi sekali dan tidak diulang — bergabunglah dengan daftar privat untuk mengetahuinya lebih dulu.",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-28 md:pt-32 lg:pt-36">
      <section className="mx-auto max-w-[1600px] px-5 pb-8 sm:px-8 lg:px-12">
        <Reveal>
          <p className="label text-ash">Layanan klien</p>
          <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,7vw,5.2rem)] leading-[0.94]">
            Mari <span className="italic">bicara</span>.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 pb-14 sm:px-8 lg:px-12">
        <RevealLine />
        <div className="grid gap-14 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <h2 className="font-display text-[1.6rem] leading-tight">Kirim pesan</h2>
            <p className="mt-3 max-w-[42ch] text-[0.86rem] leading-relaxed text-ink/55">
              Kami menjawab setiap pesan dalam satu hari kerja. Untuk pertanyaan pesanan, mohon
              sertakan nomor pesanan Anda.
            </p>
            <div className="mt-9">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:pt-2">
            <div className="border-t border-rule pt-8">
              <h2 className="font-display text-[1.6rem] leading-tight">Langsung</h2>

              <dl className="mt-6 space-y-6">
                <div>
                  <dt className="label-sm text-ash">Layanan klien</dt>
                  <dd className="mt-2 text-[0.9rem]">
                    <a href="mailto:care@noire.studio" className="link-line transition-colors hover:text-ink/70">
                      care@noire.studio
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label-sm text-ash">Studio &amp; media</dt>
                  <dd className="mt-2 text-[0.9rem]">
                    <a href="mailto:hello@noire.studio" className="link-line transition-colors hover:text-ink/70">
                      hello@noire.studio
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label-sm text-ash">Instagram</dt>
                  <dd className="mt-2 text-[0.9rem]">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line transition-colors hover:text-ink/70"
                    >
                      @noire.studio
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label-sm text-ash">Jam studio</dt>
                  <dd className="mt-2 text-[0.9rem] leading-relaxed text-ink/70">
                    Senin – Jumat, 09.00 – 18.00 WIB
                  </dd>
                </div>
                <div>
                  <dt className="label-sm text-ash">Alamat</dt>
                  <dd className="mt-2 text-[0.9rem] leading-relaxed text-ink/70">
                    NOIRÉ Studio
                    <br />
                    Jalan Senopati 24
                    <br />
                    Jakarta 12190, Indonesia
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-bone px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <p className="label text-ash">Bantuan</p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight">
              Pertanyaan, <span className="italic">dijawab</span>.
            </h2>
          </Reveal>

          <div className="mt-9 border-t border-rule">
            {faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 0.05}>
                <details className="group border-b border-rule">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <span className="text-[0.92rem]">{faq.question}</span>
                    <span className="relative h-3 w-3 shrink-0" aria-hidden>
                      <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-ink/50" />
                      <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-ink/50 transition-transform duration-300 group-open:scale-y-0" />
                    </span>
                  </summary>
                  <p className="max-w-[62ch] pb-5 text-[0.86rem] leading-relaxed text-ink/55">{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
