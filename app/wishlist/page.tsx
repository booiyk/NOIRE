import type { Metadata } from "next";
import { WishlistClient } from "@/components/wishlist/WishlistClient";

export const metadata: Metadata = {
  title: "Favorit",
  description: "Potongan yang Anda simpan dari koleksi NOIRÉ.",
};

export default function WishlistPage() {
  return (
    <div className="pt-28 md:pt-32 lg:pt-36">
      <WishlistClient />
    </div>
  );
}
