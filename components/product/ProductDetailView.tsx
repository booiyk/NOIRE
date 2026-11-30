"use client";

import Image from "next/image";
import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Viewer3D } from "@/components/three/Viewer3D";
import { SizeGuide } from "./SizeGuide";
import { useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useHydrated } from "@/lib/use-hydrated";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const reduced = useReducedMotion();
  const add = useCartStore((state) => state.add);
  const wishlisted = useWishlistStore((state) => state.ids.includes(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const hydrated = useHydrated();

  const [mode, setMode] = useState<"photos" | "3d">("photos");
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("details");

  const currentImage = product.images[activeImage];

  function handleAdd() {
    if (!size) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    add({ productId: product.id, size, color, qty });
  }

  return (
    <div className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-12">
      {/* Galeri */}
      <div>
        {product.has3d && (
          <div className="mb-4 flex items-center gap-6 border-b border-rule pb-3">
            <button
              type="button"
              onClick={() => setMode("photos")}
              aria-pressed={mode === "photos"}
              className={`label transition-colors ${
                mode === "photos" ? "text-ink" : "text-ash hover:text-ink"
              }`}
            >
              Fotografi
            </button>
            <button
              type="button"
              onClick={() => setMode("3d")}
              aria-pressed={mode === "3d"}
              className={`label transition-colors ${
                mode === "3d" ? "text-ink" : "text-ash hover:text-ink"
              }`}
            >
              Tampilan 3D
            </button>
          </div>
        )}

        <div className="relative aspect-[4/5] w-full overflow-hidden bg-bone">
          {mode === "photos" ? (
            <Image
              key={currentImage.src}
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              preload
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 55vw"
              style={{
                objectPosition: currentImage.position ?? "50% 50%",
                transform: currentImage.zoom ? `scale(${currentImage.zoom})` : undefined,
                transition: reduced ? undefined : "opacity 600ms cubic-bezier(0.16,1,0.3,1)",
              }}
              className="photo object-cover"
            />
          ) : (
            <Viewer3D
              variant={product.model3d ?? "silhouette"}
              className="h-full w-full"
              fallbackImage={product.images[0].src}
              fallbackAlt={product.images[0].alt}
              label="Seret untuk memutar objek"
              showHint
            />
          )}
        </div>

        {/* Thumbnail */}
        <div
          className="mt-3 grid gap-3"
          style={{
            gridTemplateColumns: `repeat(${Math.min(
              product.images.length + (product.has3d ? 1 : 0),
              4,
            )}, minmax(0, 1fr))`,
          }}
        >
          {product.images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => {
                setActiveImage(index);
                setMode("photos");
              }}
              aria-label={`Lihat gambar ${index + 1}: ${image.alt}`}
              aria-current={mode === "photos" && activeImage === index}
              className={`relative aspect-[4/5] overflow-hidden bg-bone transition-opacity duration-300 ${
                mode === "photos" && activeImage === index
                  ? "opacity-100 outline outline-1 outline-offset-2 outline-ink/40"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="120px"
                style={{
                  objectPosition: image.position ?? "50% 50%",
                  transform: image.zoom ? `scale(${image.zoom})` : undefined,
                }}
                className="photo object-cover"
              />
            </button>
          ))}
          {product.has3d && (
            <button
              type="button"
              onClick={() => setMode("3d")}
              aria-label="Lihat dalam 3D"
              aria-current={mode === "3d"}
              className={`relative flex aspect-[4/5] flex-col items-center justify-center gap-2 bg-bone transition-opacity duration-300 ${
                mode === "3d" ? "opacity-100 outline outline-1 outline-offset-2 outline-ink/40" : "opacity-60 hover:opacity-100"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden className="text-ink/50">
                <path
                  d="M12 2.8 21 7.6v8.8L12 21.2 3 16.4V7.6l9-4.8Z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path d="M3 7.6l9 4.9 9-4.9M12 12.5v8.7" stroke="currentColor" strokeWidth="1.1" />
              </svg>
              <span className="label-sm text-ink/50">3D</span>
            </button>
          )}
        </div>
      </div>

      {/* Panel informasi & pembelian */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="label text-ash">{product.tagline}</p>
        <h1 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.03]">{product.name}</h1>
        <p className="mt-3 text-[1.02rem] tabular-nums">{formatPrice(product.price)}</p>

        <p className="mt-6 max-w-[52ch] text-[0.88rem] leading-relaxed text-ink/60">{product.description}</p>

        {/* Warna */}
        <div className="mt-8">
          <p className="label-sm text-ash">
            Warna — <span className="text-ink">{color}</span>
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            {product.colors.map((option) => (
              <button
                key={option.name}
                type="button"
                onClick={() => setColor(option.name)}
                aria-label={option.name}
                aria-pressed={color === option.name}
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                  color === option.name ? "border-ink" : "border-transparent hover:border-ink/30"
                }`}
              >
                <span
                  className="block h-5 w-5 rounded-full border border-ink/15"
                  style={{ backgroundColor: option.hex }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Ukuran */}
        <div className="mt-7">
          <div className="flex items-center justify-between">
            <p className="label-sm text-ash">Ukuran</p>
            <SizeGuide />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setSize(option);
                  setSizeError(false);
                }}
                aria-pressed={size === option}
                className={`min-w-[52px] border px-3 py-3 text-[0.68rem] tracking-[0.16em] transition-colors duration-300 ${
                  size === option
                    ? "border-ink bg-ink text-paper"
                    : "border-rule text-ink/70 hover:border-ink hover:text-ink"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          {sizeError && (
            <p role="alert" className="mt-2 text-[0.72rem] text-ink/60">
              Pilih ukuran sebelum menambahkan ke keranjang.
            </p>
          )}
        </div>

        {/* Jumlah + aksi */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <div className="flex w-full max-w-[148px] items-center justify-between border border-ink/15 px-2 sm:w-[124px]">
            <button
              type="button"
              onClick={() => setQty(Math.max(1, qty - 1))}
              aria-label="Kurangi jumlah"
              className="px-3 py-3.5 text-sm text-ink/60 transition-colors hover:text-ink"
            >
              −
            </button>
            <span className="text-[0.82rem] tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(Math.min(10, qty + 1))}
              aria-label="Tambah jumlah"
              className="px-3 py-3.5 text-sm text-ink/60 transition-colors hover:text-ink"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="label flex-1 bg-ink py-4 text-paper transition-opacity duration-500 hover:opacity-85"
          >
            Tambah ke keranjang — {formatPrice(product.price * qty)}
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={hydrated ? wishlisted : false}
            aria-label={wishlisted ? "Hapus dari favorit" : "Simpan ke favorit"}
            className="flex items-center justify-center border border-rule px-5 py-3.5 text-ink/60 transition-colors hover:border-ink hover:text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden>
              <path
                d="M10 17s-6.6-4.1-6.6-8.2A3.6 3.6 0 0 1 10 6.1a3.6 3.6 0 0 1 6.6 2.7C16.6 12.9 10 17 10 17Z"
                fill={hydrated && wishlisted ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.1"
              />
            </svg>
          </button>
        </div>

        <p className="mt-4 text-[0.72rem] leading-relaxed text-ash">
          Gratis ongkir di atas Rp 1.500.000 · Pengembalian di atelier dalam 30 hari
        </p>

        {/* Akordeon */}
        <div className="mt-10 border-t border-rule">
          {[
            {
              id: "details",
              title: "Detail",
              content: (
                <ul className="space-y-2">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex gap-3 text-[0.82rem] leading-relaxed text-ink/60">
                      <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-ink/30" />
                      {detail}
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              id: "material",
              title: "Bahan",
              content: <p className="text-[0.82rem] leading-relaxed text-ink/60">{product.material}</p>,
            },
            {
              id: "care",
              title: "Perawatan",
              content: (
                <ul className="space-y-1.5">
                  {product.care.map((item) => (
                    <li key={item} className="text-[0.82rem] leading-relaxed text-ink/60">
                      {item}
                    </li>
                  ))}
                </ul>
              ),
            },
          ].map((section) => {
            const isOpen = openSection === section.id;
            return (
              <div key={section.id} className="border-b border-rule">
                <h2>
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? null : section.id)}
                    aria-expanded={isOpen}
                    aria-controls={`section-${section.id}`}
                    className="flex w-full items-center justify-between py-4 text-left"
                  >
                    <span className="label">{section.title}</span>
                    <span className="relative h-3 w-3" aria-hidden>
                      <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-ink/50" />
                      <span
                        className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-ink/50 transition-transform duration-300"
                        style={{ transform: isOpen ? "translateX(-50%) scaleY(0)" : "translateX(-50%) scaleY(1)" }}
                      />
                    </span>
                  </button>
                </h2>
                <div
                  id={`section-${section.id}`}
                  hidden={!isOpen}
                  className="overflow-hidden pb-5"
                >
                  {section.content}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
