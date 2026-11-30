"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickView } from "@/components/product/QuickView";
import { Reveal, RevealLine } from "@/components/ui/Reveal";
import type { Product } from "@/lib/types";

export function NewArrivals({ products }: { products: Product[] }) {
  const [quickView, setQuickView] = useState<Product | null>(null);

  return (
    <section className="bg-paper px-5 py-20 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="label text-ash">Kedatangan terbaru</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02]">
              Tambahan <span className="italic">terbaru</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Link href="/shop" className="label link-line text-ink/55 transition-colors hover:text-ink">
              Lihat semua
            </Link>
          </Reveal>
        </div>

        <RevealLine className="mt-9" />

        <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-5">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onQuickView={setQuickView}
              sizes="(max-width: 640px) 50vw, 25vw"
            />
          ))}
        </div>
      </div>

      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}
