import type { Metadata } from "next";
import { ShopClient, type SortKey } from "@/components/shop/ShopClient";
import { categories } from "@/lib/products";

export const metadata: Metadata = {
  title: "Toko",
  description:
    "Jelajahi koleksi NOIRÉ — kaos, kemeja, jaket, celana, dan aksesori dalam palet monokrom yang ketat.",
};

const sortKeys: SortKey[] = ["featured", "price-asc", "price-desc", "newest", "name-asc"];

interface ShopPageProps {
  searchParams: Promise<{ category?: string; q?: string; sort?: string }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;

  const requestedCategory = params.category ?? "all";
  const category = categories.some((entry) => entry.id === requestedCategory)
    ? requestedCategory
    : "all";

  const requestedSort = params.sort ?? "featured";
  const sort = sortKeys.includes(requestedSort as SortKey)
    ? (requestedSort as SortKey)
    : "featured";

  const query = (params.q ?? "").slice(0, 80);

  return (
    <div className="pt-28 md:pt-32 lg:pt-36">
      <ShopClient initialCategory={category} initialQuery={query} initialSort={sort} />
    </div>
  );
}
