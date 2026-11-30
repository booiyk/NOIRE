"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useHydrated } from "@/lib/use-hydrated";
import { formatPrice } from "@/lib/format";
import { EASE } from "@/lib/motion";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  index?: number;
  onQuickView?: (product: Product) => void;
  sizes?: string;
}

export function ProductCard({
  product,
  priority = false,
  index = 0,
  onQuickView,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [quickFocused, setQuickFocused] = useState(false);
  const reduced = useReducedMotion();
  const hydrated = useHydrated();
  const wishlisted = useWishlistStore((state) => state.ids.includes(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);

  const primary = product.images[0];
  const secondary = product.images[1] ?? product.images[0];

  return (
    <motion.article
      initial={reduced ? undefined : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.8, ease: EASE, delay: Math.min(index * 0.06, 0.3) }}
      className="group relative"
    >
      <div
        className="relative overflow-hidden bg-bone"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Link href={`/product/${product.slug}`} className="block" aria-label={`Lihat ${product.name}`}>
          <div className="relative aspect-[4/5] w-full">
            <Image
              src={primary.src}
              alt={primary.alt}
              fill
              preload={priority}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              sizes={sizes}
              style={{ objectPosition: primary.position ?? "50% 50%" }}
              className={`photo object-cover transition-all duration-[1.1s] ease-editorial ${
                hovered && !reduced ? "scale-[1.045] opacity-0" : "scale-100 opacity-100"
              }`}
            />
            <Image
              src={secondary.src}
              alt={secondary.alt}
              fill
              loading="lazy"
              sizes={sizes}
              style={{
                objectPosition: secondary.position ?? "50% 50%",
                transform: secondary.zoom ? `scale(${secondary.zoom})` : undefined,
              }}
              className={`photo object-cover transition-all duration-[1.1s] ease-editorial ${
                hovered && !reduced ? "scale-[1.03] opacity-100" : "scale-[1.08] opacity-0"
              }`}
            />
          </div>
        </Link>

        {/* Penanda produk baru */}
        {product.isNew && (
          <span className="label-sm pointer-events-none absolute left-3 top-3 bg-paper/85 px-2.5 py-1.5 text-ink/70 backdrop-blur-sm">
            Baru
          </span>
        )}

        {/* Tombol wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={hydrated ? wishlisted : false}
          aria-label={wishlisted ? `Hapus ${product.name} dari favorit` : `Simpan ${product.name} ke favorit`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-paper/80 text-ink/60 backdrop-blur-sm transition-colors hover:text-ink"
        >
          <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden>
            <path
              d="M10 17s-6.6-4.1-6.6-8.2A3.6 3.6 0 0 1 10 6.1a3.6 3.6 0 0 1 6.6 2.7C16.6 12.9 10 17 10 17Z"
              fill={hydrated && wishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.1"
            />
          </svg>
        </button>

        {/* Pratinjau cepat — tersembunyi dari pointer saat tidak aktif agar
            tidak terklik tanpa sengaja, tetapi tetap dapat dijangkau keyboard */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            onFocus={() => setQuickFocused(true)}
            onBlur={() => setQuickFocused(false)}
            aria-label={`Lihat cepat ${product.name}`}
            className={`label absolute inset-x-3 bottom-3 hidden bg-paper/90 py-3 text-ink backdrop-blur-sm transition-all duration-500 ease-editorial hover:bg-ink hover:text-paper md:block ${
              hovered || quickFocused
                ? `opacity-100 ${reduced ? "" : "translate-y-0"}`
                : `pointer-events-none opacity-0 ${reduced ? "" : "translate-y-2"}`
            }`}
          >
            Lihat cepat
          </button>
        )}
      </div>

      <div className="mt-3.5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/product/${product.slug}`}
            className="min-w-0 text-[0.86rem] leading-snug text-ink transition-opacity hover:opacity-60"
          >
            {product.name}
          </Link>
          <span className="shrink-0 pt-0.5 text-[0.82rem] tabular-nums text-ink/80">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="label-sm mt-1.5 text-ash">{product.tagline}</p>
      </div>
    </motion.article>
  );
}
