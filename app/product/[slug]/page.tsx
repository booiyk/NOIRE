import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { categories, getProductBySlug, getRelatedProducts, products } from "@/lib/products";
import { formatPrice } from "@/lib/format";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Produk tidak ditemukan" };
  }

  return {
    title: product.name,
    description: `${product.name} — ${formatPrice(product.price)}. ${product.tagline} ${product.material}.`,
    openGraph: {
      title: `${product.name} — NOIRÉ`,
      description: product.description.slice(0, 160),
      images: [{ url: product.images[0].src, alt: product.images[0].alt }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = categories.find((entry) => entry.id === product.category);
  const related = getRelatedProducts(product, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => image.src),
    brand: { "@type": "Brand", name: "NOIRÉ" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="pt-28 md:pt-32 lg:pt-36">
      {/* Remah roti */}
      <nav aria-label="Remah roti" className="mx-auto max-w-[1600px] px-5 pb-8 sm:px-8 lg:px-12">
        <ol className="label-sm flex flex-wrap items-center gap-2 text-ash">
          <li>
            <Link href="/" className="transition-colors hover:text-ink">
              Beranda
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/shop" className="transition-colors hover:text-ink">
              Toko
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              href={`/shop?category=${product.category}`}
              className="transition-colors hover:text-ink"
            >
              {category?.label ?? "Koleksi"}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-ink/70">
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductDetailView product={product} />

      {/* Rekomendasi */}
      <section className="border-t border-rule px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <p className="label text-ash">Anda mungkin juga mempertimbangkan</p>
              <h2 className="mt-3 font-display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-tight">
                Lengkapi <span className="italic">siluetnya</span>.
              </h2>
            </Reveal>
            <Link href="/shop" className="label link-line text-ink/55 transition-colors hover:text-ink">
              Semua produk
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-5">
            {related.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} sizes="(max-width: 768px) 50vw, 33vw" />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        // Data terstruktur produk untuk mesin pencari
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
