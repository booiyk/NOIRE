import Link from "next/link";
import { Marquee } from "@/components/ui/Marquee";
import { categories } from "@/lib/products";

const columns = [
  {
    title: "Toko",
    links: [
      { href: "/shop", label: "Semua produk" },
      ...categories.map((category) => ({
        href: `/shop?category=${category.id}`,
        label: category.label,
      })),
    ],
  },
  {
    title: "Tentang",
    links: [
      { href: "/about", label: "Tentang Noiré" },
      { href: "/about#philosophy", label: "Filosofi" },
      { href: "/about#quality", label: "Prinsip kualitas" },
      { href: "/contact", label: "Kontak" },
    ],
  },
  {
    title: "Layanan",
    links: [
      { href: "/shipping", label: "Pengiriman & pengembalian" },
      { href: "/size-guide", label: "Panduan ukuran" },
      { href: "/care", label: "Perawatan" },
      { href: "/wishlist", label: "Favorit" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-obsidian text-paper">
      <div className="border-b border-white/10 py-3">
        <Marquee
          items={["Sedikit, tapi berbeda.", "Bentuk mengikuti identitas.", "Dibuat dengan niat."]}
          className="text-paper/45"
          separator="—"
          slow
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-5 pb-8 pt-14 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <p className="font-display text-[2.6rem] leading-none tracking-[0.16em] sm:text-[3.4rem]">
              NOIRÉ
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/50">
              Pakaian premium dan streetwear kontemporer. Didesain dalam edisi kecil, diproduksi
              tanpa berlebihan.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="label link-line text-paper/60 hover:text-paper"
              >
                Instagram
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="label link-line text-paper/60 hover:text-paper"
              >
                Pinterest
              </a>
              <a href="mailto:hello@noire.studio" className="label link-line text-paper/60 hover:text-paper">
                Email
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="label text-paper/35">{column.title}</h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-[0.82rem] text-paper/65 transition-colors hover:text-paper"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="label text-paper/35">© 2026 Noiré Studio — Semua hak dilindungi</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/privacy" className="label text-paper/35 transition-colors hover:text-paper">
              Privasi
            </Link>
            <Link href="/terms" className="label text-paper/35 transition-colors hover:text-paper">
              Ketentuan
            </Link>
            <span className="label text-paper/35">Jakarta · Paris</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
