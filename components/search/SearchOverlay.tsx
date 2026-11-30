"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { categories, searchProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const suggestions = ["Kaos oversized", "Kemeja", "Jaket", "Rajutan", "Denim"];

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

function categoryLabel(id: string): string {
  return categories.find((entry) => entry.id === id)?.label ?? "Koleksi";
}

/**
 * Panel pencarian di header: hasil instan, navigasi keyboard (panah + Enter),
 * kunci scroll, tombol Escape, dan perangkap fokus.
 */
export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [mounted, setMounted] = useState(false);
  const [term, setTerm] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => searchProducts(term, 6), [term]);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => {
    setTerm("");
    setActive(0);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  useEffect(() => {
    setActive(0);
  }, [term]);

  if (!mounted || !open) return null;

  const go = (href: string) => {
    close();
    router.push(href);
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const target = results[active];
      const trimmed = term.trim();
      if (target) go(`/product/${target.slug}`);
      else if (trimmed) go(`/shop?q=${encodeURIComponent(trimmed)}`);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[95] flex items-start justify-center">
      <button
        type="button"
        aria-label="Tutup pencarian"
        onClick={close}
        className="absolute inset-0 cursor-default bg-obsidian/55 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-title"
        className="relative z-10 max-h-[92svh] w-full overflow-y-auto bg-paper"
      >
        <div className="mx-auto max-w-[980px] px-5 pb-10 pt-7 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4">
            <p id="search-title" className="label text-ash">
              Cari koleksi
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Tutup pencarian"
              className="p-2 text-ink/40 transition-colors hover:text-ink"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3 border-b border-ink pb-4">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden className="shrink-0 text-ink/40">
              <circle cx="8.6" cy="8.6" r="6.1" stroke="currentColor" strokeWidth="1.1" />
              <path d="M13.2 13.2 18 18" stroke="currentColor" strokeWidth="1.1" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              onKeyDown={onInputKeyDown}
              placeholder="Nama, bahan, kategori"
              aria-label="Cari produk"
              aria-controls="search-results"
              className="w-full bg-transparent font-display text-[clamp(1.35rem,3vw,2rem)] leading-none outline-none"
            />
            <span className="label hidden shrink-0 text-ash md:block">Esc</span>
          </div>

          {term.trim() ? (
            results.length > 0 ? (
              <div id="search-results" className="mt-6">
                <ul className="divide-y divide-rule/70 border-b border-rule/70">
                  {results.map((product, index) => (
                    <li key={product.id}>
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={close}
                        onMouseEnter={() => setActive(index)}
                        className={`flex items-center gap-4 py-3 transition-colors ${
                          index === active ? "bg-bone" : "bg-transparent"
                        }`}
                      >
                        <span className="relative h-16 w-14 shrink-0 overflow-hidden bg-bone">
                          <Image
                            src={product.images[0].src}
                            alt={product.images[0].alt}
                            fill
                            sizes="56px"
                            className="photo object-cover"
                            style={{ objectPosition: product.images[0].position ?? "50% 50%" }}
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-[1.15rem] leading-tight">
                            {product.name}
                          </span>
                          <span className="label-sm mt-1.5 block text-ash">
                            {categoryLabel(product.category)}
                          </span>
                        </span>
                        <span className="shrink-0 text-[0.85rem] tabular-nums">
                          {formatPrice(product.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/shop?q=${encodeURIComponent(term.trim())}`}
                  onClick={close}
                  className="label mt-6 inline-flex items-center gap-2 border border-ink px-6 py-3.5 transition-colors duration-500 hover:bg-ink hover:text-paper"
                >
                  Lihat semua hasil
                  <svg width="12" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
                    <path d="M0 5h14.5M10.5 1 15 5l-4.5 4" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </Link>
              </div>
            ) : (
              <div className="mt-8">
                <p className="font-display text-[clamp(1.4rem,2.6vw,1.8rem)]">
                  Tidak ada hasil untuk &ldquo;{term.trim()}&rdquo;.
                </p>
                <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ash">
                  Coba bahan, kategori, atau siluet. Delapan potongan kami ada di halaman Toko.
                </p>
              </div>
            )
          ) : (
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="label-sm text-ash">Kategori</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <li>
                    <Link
                      href="/shop"
                      onClick={close}
                      className="label block border border-rule px-4 py-2.5 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                    >
                      Semua produk
                    </Link>
                  </li>
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link
                        href={`/shop?category=${category.id}`}
                        onClick={close}
                        className="label block border border-rule px-4 py-2.5 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                      >
                        {category.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="label-sm text-ash">Pencarian populer</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {suggestions.map((suggestion) => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => setTerm(suggestion)}
                        className="label border border-rule px-4 py-2.5 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                      >
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
