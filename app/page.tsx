import { Hero } from "@/components/home/Hero";
import { Collections } from "@/components/home/Collections";
import { NewArrivals } from "@/components/home/NewArrivals";
import { Campaign } from "@/components/home/Campaign";
import { Philosophy } from "@/components/home/Philosophy";
import { Newsletter } from "@/components/home/Newsletter";
import { newArrivals } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Collections />
      <NewArrivals products={newArrivals} />
      <Campaign />
      <Philosophy />
      <Newsletter />
    </>
  );
}
