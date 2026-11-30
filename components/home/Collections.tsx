import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealLine } from "@/components/ui/Reveal";

interface Collection {
  label: string;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
}

const collections: Collection[] = [
  {
    label: "01 — Atasan",
    title: "Struktur Tenang",
    description: "Kaos dan kemeja yang menjaga garisnya.",
    href: "/shop?category=tees",
    image: "/images/tee-2.jpg",
    alt: "Kaos esensial dikenakan dalam cahaya studio",
  },
  {
    label: "02 — Luaran",
    title: "Volume Terbangun",
    description: "Denim, fleece, dan rajut yang berisi.",
    href: "/shop?category=jackets",
    image: "/images/jacket-1.jpg",
    alt: "Jaket denim bergantung dalam cahaya studio",
  },
  {
    label: "03 — Aksesori",
    title: "Garis Terakhir",
    description: "Topi dan objek tanpa logo.",
    href: "/shop?category=accessories",
    image: "/images/cap-1.jpg",
    alt: "Topi katun yang sudah dicuci dalam detail",
  },
];

const featured = collections[0];
const secondary = collections.slice(1);

function CollectionCard({
  item,
  aspect,
  sizes,
}: {
  item: Collection;
  aspect: string;
  sizes: string;
}) {
  return (
    <Link href={item.href} className="group block h-full">
      <div className={`relative w-full overflow-hidden bg-bone ${aspect}`}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes={sizes}
          loading="lazy"
          className="photo object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-obsidian/0 transition-colors duration-700 group-hover:bg-obsidian/10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
          <div>
            <p className="label-sm text-paper/85">{item.label}</p>
            <h3 className="mt-2 font-display text-[1.5rem] leading-tight text-paper md:text-[1.9rem]">
              {item.title}
            </h3>
            <p className="mt-1 text-[0.76rem] text-paper/80">{item.description}</p>
          </div>
          <span className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-paper/40 text-paper transition-transform duration-500 ease-editorial group-hover:translate-x-1">
            <svg width="12" height="12" viewBox="0 0 16 10" fill="none" aria-hidden>
              <path d="M0 5h14.5M10.5 1 15 5l-4.5 4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function Collections() {
  return (
    <section className="bg-paper px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="label text-ash">Koleksi pilihan</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02]">
              Tiga cara memakai <span className="italic">kesunyian</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/shop" className="label link-line text-ink/55 transition-colors hover:text-ink">
              Semua produk
            </Link>
          </Reveal>
        </div>

        <RevealLine className="mt-9" />

        {/* Kartu utama menentukan tinggi baris; kolom kanan membagi tinggi itu
            menjadi dua bagian sama besar sehingga tidak ada ruang kosong. */}
        <div className="mt-9 grid gap-4 md:grid-cols-12 md:gap-5">
          <Reveal className="md:col-span-7">
            <CollectionCard
              item={featured}
              aspect="aspect-[4/5] md:aspect-[3/4]"
              sizes="(max-width: 768px) 100vw, 55vw"
            />
          </Reveal>

          <div className="grid gap-4 md:col-span-5 md:grid-rows-2 md:gap-5">
            {secondary.map((item, index) => (
              <Reveal key={item.title} delay={(index + 1) * 0.08} className="h-full">
                <CollectionCard
                  item={item}
                  aspect="aspect-[4/5] md:aspect-auto md:h-full"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
