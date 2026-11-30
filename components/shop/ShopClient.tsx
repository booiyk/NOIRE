"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickView } from "@/components/product/QuickView";
import { categories, products, searchProducts } from "@/lib/products";
import type { Product } from "@/lib/types";

export type SortKey = "featured" | "price-asc" | "price-desc" | "name-asc" | "newest";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Unggulan" },
  { value: "price-asc", label: "Harga — terendah ke tertinggi" },
  { value: "price-desc", label: "Harga — tertinggi ke terendah" },
  { value: "newest", label: "Terbaru" },
  { value: "name-asc", label: "Nama — A sampai Z" },
];

interface ShopClientProps {
  initialCategory?: string;
  initialQuery?: string;
  initialSort?: SortKey;
}

export function ShopClient({
  initialCategory = "all",
  initialQuery = "",
  initialSort = "featured",
}: ShopClientProps) {
  const pathname = usePathname();
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const previousFilters = useRef({ category: initialCategory, sort: initialSort });

  // Tautan dari footer, panel pencarian, atau riwayat membawa keadaan awal.
  useEffect(() => {
    setCategory(initialCategory);
    setQuery(initialQuery);
    setSort(initialSort);
  }, [initialCategory, initialQuery, initialSort]);

  // Filter ditulis balik ke URL agar tautan bisa dibagikan dan dipulihkan oleh
  // tombol Back. Mengganti kategori/urutan membuat entri riwayat baru; mengetik
  // kata kunci hanya memperbarui entri yang sedang aktif supaya riwayat tidak
  // dipenuhi keadaan pencarian yang sama.
  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (query.trim()) params.set("q", query.trim());
    if (sort !== "featured") params.set("sort", sort);
    const search = params.toString();
    const next = `${pathname}${search ? `?${search}` : ""}`;
    const current = `${window.location.pathname}${window.location.search}`;

    const filterChanged =
      previousFilters.current.category !== category || previousFilters.current.sort !== sort;
    previousFilters.current = { category, sort };

    if (next === current) return;

    const timer = window.setTimeout(() => {
      if (filterChanged) {
        window.history.pushState(window.history.state, "", next);
      } else {
        window.history.replaceState(window.history.state, "", next);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [category, query, sort, pathname]);

  // Tombol Back/Forward memulihkan filter dari URL.
  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const nextCategory = params.get("category") ?? "all";
      const nextQuery = params.get("q") ?? "";
      const nextSort = params.get("sort") ?? "featured";

      setCategory(categories.some((entry) => entry.id === nextCategory) ? nextCategory : "all");
      setQuery(nextQuery);
      setSort(
        sortOptions.some((option) => option.value === nextSort)
          ? (nextSort as SortKey)
          : "featured",
      );

      // Cincin fokus pada tombol filter lama akan menyesatkan setelah keadaan
      // dipulihkan, jadi fokus dilepas saat riwayat berpindah.
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const visible = useMemo(() => {
    const term = query.trim();
    const matched = term ? searchProducts(term) : products;
    const filtered = matched.filter(
      (product) => category === "all" || product.category === category,
    );

    const sorted = [...filtered];

    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        break;
    }

    return sorted;
  }, [category, query, sort]);

  const activeLabel =
    category === "all"
      ? "Semua produk"
      : categories.find((entry) => entry.id === category)?.label ?? "Semua produk";

  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 lg:px-12">
      {/* Kepala katalog */}
      <div className="border-b border-rule pb-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-ash">Toko — {activeLabel}</p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.0]">
              Koleksi <span className="italic">musim ini</span>.
            </h1>
            {query.trim() && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="label mt-5 flex items-center gap-2 border border-rule px-3.5 py-2.5 text-ink/60 transition-colors hover:border-ink hover:text-ink"
              >
                &ldquo;{query.trim()}&rdquo;
                <svg width="10" height="10" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" />
                </svg>
                <span className="sr-only">Hapus pencarian</span>
              </button>
            )}
          </div>
          <p className="label text-ash">
            {visible.length} {visible.length === 1 ? "potongan" : "potongan"}
          </p>
        </div>

        {/* Pencarian + pengurutan */}
        <div className="mt-9 grid gap-5 md:grid-cols-2 md:items-end md:gap-10">
          <div className="relative w-full">
            <label htmlFor="product-search" className="label-sm block text-ash">
              Cari
            </label>
            <div className="mt-2 flex items-center gap-2 border-b border-ink/20 pb-2 transition-colors focus-within:border-ink">
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden className="shrink-0 text-ink/40">
                <circle cx="8.6" cy="8.6" r="6.1" stroke="currentColor" strokeWidth="1.1" />
                <path d="M13.2 13.2 18 18" stroke="currentColor" strokeWidth="1.1" />
              </svg>
              <input
                id="product-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari berdasarkan nama, bahan, kategori"
                className="w-full bg-transparent text-[0.9rem] outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Hapus pencarian"
                  className="label-sm shrink-0 text-ash hover:text-ink"
                >
                  Hapus
                </button>
              )}
            </div>
          </div>

          <div className="w-full">
            <label htmlFor="product-sort" className="label-sm block text-ash">
              Urutkan
            </label>
            <div className="relative mt-2 flex items-center border-b border-ink/20 pb-2 transition-colors focus-within:border-ink">
              <select
                id="product-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="w-full appearance-none bg-transparent pr-6 text-[0.85rem] outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden
                width="8"
                height="5"
                viewBox="0 0 8 5"
                fill="none"
                className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink/40"
              >
                <path d="M0 0l4 4 4-4" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>

        {/* Filter kategori */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={`label border px-4 py-2.5 transition-colors duration-300 ${
              category === "all" ? "border-ink bg-ink text-paper" : "border-rule text-ink/60 hover:border-ink hover:text-ink"
            }`}
          >
            Semua produk
          </button>
          {categories.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setCategory(entry.id)}
              aria-pressed={category === entry.id}
              className={`label border px-4 py-2.5 transition-colors duration-300 ${
                category === entry.id
                  ? "border-ink bg-ink text-paper"
                  : "border-rule text-ink/60 hover:border-ink hover:text-ink"
              }`}
            >
              {entry.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid produk */}
      {visible.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {visible.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              priority={index < 4}
              onQuickView={setQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="mt-20 flex flex-col items-center text-center">
          <p className="font-display text-[1.7rem]">
            {query.trim() ? "Tidak ada yang cocok dengan pencarian itu." : "Belum ada potongan di kategori ini."}
          </p>
          <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-ash">
            Coba kata lain, atau lihat seluruh koleksi.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setSort("featured");
            }}
            className="label mt-8 border border-ink px-7 py-3.5 transition-colors duration-500 hover:bg-ink hover:text-paper"
          >
            Atur ulang filter
          </button>
        </div>
      )}

      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
