"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/lib/types";

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickView({ product, onClose }: QuickViewProps) {
  const add = useCartStore((state) => state.add);
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0]);
      setError(false);
    }
  }, [product]);

  function handleAdd() {
    if (!product) return;
    if (!size) {
      setError(true);
      return;
    }
    add({ productId: product.id, size, color: product.colors[0].name });
    onClose();
  }

  return (
    <Modal open={Boolean(product)} onClose={onClose} labelledBy="quickview-title" className="max-w-[980px] px-4">
      {product && (
        <div className="grid overflow-hidden bg-paper md:grid-cols-2">
          <div className="relative aspect-[4/5] w-full bg-bone md:aspect-auto md:min-h-[520px]">
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              fill
              sizes="(max-width: 768px) 100vw, 490px"
              className="photo object-cover"
              style={{ objectPosition: product.images[0].position ?? "50% 50%" }}
            />
          </div>

          <div className="relative flex flex-col p-6 sm:p-9">
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau"
              className="absolute right-5 top-5 p-1 text-ink/40 transition-colors hover:text-ink"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </button>

            <p className="label text-ash">{product.tagline}</p>
            <h2 id="quickview-title" className="mt-3 font-display text-[1.9rem] leading-tight sm:text-[2.2rem]">
              {product.name}
            </h2>
            <p className="mt-2 text-[0.95rem] tabular-nums">{formatPrice(product.price)}</p>

            <p className="mt-5 text-[0.85rem] leading-relaxed text-ink/60">
              {product.description.split(". ").slice(0, 2).join(". ")}.
            </p>

            <div className="mt-7">
              <p className="label-sm text-ash">Ukuran</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSize(option);
                      setError(false);
                    }}
                    aria-pressed={size === option}
                    className={`min-w-[46px] border px-3 py-2.5 text-[0.68rem] tracking-[0.16em] transition-colors duration-300 ${
                      size === option
                        ? "border-ink bg-ink text-paper"
                        : "border-rule text-ink/70 hover:border-ink"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {error && <p className="mt-2 text-[0.7rem] text-ink/60">Mohon pilih ukuran.</p>}
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="label bg-ink py-4 text-paper transition-opacity duration-500 hover:opacity-85"
              >
                Tambah ke keranjang
              </button>
              <Link
                href={`/product/${product.slug}`}
                onClick={onClose}
                className="label border border-rule py-3.5 text-center text-ink/60 transition-colors hover:border-ink hover:text-ink"
              >
                Lihat detail lengkap
              </Link>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
