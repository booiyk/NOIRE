"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useHydrated } from "@/lib/use-hydrated";
import { products } from "@/lib/products";

export function WishlistClient() {
  const ids = useWishlistStore((state) => state.ids);
  const clear = useWishlistStore((state) => state.clear);
  const hydrated = useHydrated();

  const saved = products.filter((product) => ids.includes(product.id));

  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-8">
        <div>
          <p className="label text-ash">Potongan tersimpan</p>
          <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.0]">
            Daftar <span className="italic">favorit</span>.
          </h1>
        </div>
        {hydrated && saved.length > 0 && (
          <button
            type="button"
            onClick={clear}
            className="label-sm text-ash transition-colors hover:text-ink"
          >
            Kosongkan daftar
          </button>
        )}
      </div>

      {!hydrated ? (
        <p className="mt-16 text-center text-sm text-ash">Memuat potongan tersimpan…</p>
      ) : saved.length === 0 ? (
        <div className="mt-20 flex flex-col items-center text-center">
          <p className="font-display text-[1.8rem]">Belum ada yang disimpan.</p>
          <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-ash">
            Tekan ikon hati pada produk mana pun untuk menyimpannya di sini. Daftar Anda hanya
            tersimpan di perangkat ini.
          </p>
          <Link
            href="/shop"
            className="label mt-8 border border-ink px-7 py-3.5 transition-colors duration-500 hover:bg-ink hover:text-paper"
          >
            Jelajahi koleksi
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {saved.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} priority={index < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
