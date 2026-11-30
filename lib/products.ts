import type { Product, Category } from "./types";

export const categories: Category[] = [
  { id: "tees", label: "Kaos" },
  { id: "shirts", label: "Kemeja" },
  { id: "jackets", label: "Jaket" },
  { id: "pants", label: "Celana" },
  { id: "accessories", label: "Aksesori" },
];

const BLACK = { name: "Hitam Void", hex: "#0A0A0A" };
const CHALK = { name: "Kapur", hex: "#EDEDE9" };
const ASH = { name: "Abu", hex: "#8C8C8A" };

export const products: Product[] = [
  {
    id: "p-01",
    slug: "essential-oversized-tee",
    name: "Kaos Oversized Esensial",
    price: 450000,
    category: "tees",
    tagline: "Fondasi dari lemari pakaian.",
    description:
      "Dipotong dari katun kompak berbobot dengan bahu turun yang disengaja, Kaos Oversized Esensial menjaga bentuknya setelah setiap pencucian. Badan kain dicelup jadi dalam satu nada, diselesaikan dengan kerah berusuk berjahit ganda yang tetap rapi. Dipakai sendiri atau berlapis di bawah jaket, ia adalah awal yang tenang dari segalanya.",
    details: [
      "Bahu turun dengan badan longgar dan berisi",
      "Garis leher rib dengan jahitan ganda",
      "Dicelup jadi untuk nada yang dalam dan rata",
      "Dibuat di Portugal",
    ],
    material: "100% katun organik kompak, 260 g/m²",
    care: ["Cuci dingin 30°C", "Jangan pakai pemutih", "Keringkan dengan panas rendah", "Setrika hangat dari sisi dalam"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [CHALK, BLACK, ASH],
    images: [
      { src: "/images/tee-2.jpg", alt: "Kaos Oversized Esensial dikenakan dalam cahaya studio" },
      { src: "/images/editorial-02.jpg", alt: "Detail konstruksi katun pada hanger kayu", position: "50% 88%", zoom: 1.55 },
    ],
    has3d: true,
    model3d: "tshirt",
    isNew: true,
    featured: true,
  },
  {
    id: "p-02",
    slug: "structured-cotton-shirt",
    name: "Kemeja Katun Terstruktur",
    price: 850000,
    category: "shirts",
    tagline: "Presisi, dikenakan ringan.",
    description:
      "Kemeja yang dibangun di atas garis bahu bersih dan kerah yang berdiri sendiri. Ditenun dari katun stapel panjang dengan rasa kering dan sedikit kaku seperti kertas, disetrika sekali di atelier lalu mempertahankan posturnya sepanjang hari. Kancing cangkang mutiara, satu saku dada, dan ujung bawah yang jatuh tanpa terlipat.",
    details: [
      "Kerah terstruktur dengan penopang yang bisa dilepas",
      "Satu saku dada tempel",
      "Kancing cangkang mutiara",
      "Ujung bawah ekor yang melengkung",
    ],
    material: "100% poplin katun stapel panjang, 120 g/m²",
    care: ["Cuci mesin dengan air dingin", "Gantung hingga kering", "Setrika saat masih sedikit lembap", "Jangan pakai mesin pengering"],
    sizes: ["S", "M", "L", "XL"],
    colors: [CHALK, BLACK],
    images: [
      { src: "/images/shirt-1.jpg", alt: "Kemeja Katun Terstruktur pada hanger dengan latar abu-abu" },
    ],
    has3d: true,
    model3d: "tailored",
    isNew: true,
    featured: true,
  },
  {
    id: "p-03",
    slug: "minimalist-hoodie",
    name: "Hoodie Minimalis",
    price: 1100000,
    category: "jackets",
    tagline: "Kesunyian, dalam fleece.",
    description:
      "Fleece berbobot dengan bagian dalam disikat, dibiarkan dan dibiarkan tanpa hiasan di luar. Tudung dipotong dari dua panel sehingga berdiri, tidak jatuh, dan tali serut berujung mentah menghilang ke dalam jahitan. Pakaian yang tidak perlu membuktikan apa pun.",
    details: [
      "Tudung terstruktur dua panel",
      "Saluran tali serut tersembunyi",
      "Manset dan ujung bawah berusuk",
      "Jahitan samping rata",
    ],
    material: "100% fleece katun organik dengan bagian dalam disikat, 480 g/m²",
    care: ["Cuci dingin dari sisi dalam", "Jangan pakai pemutih", "Keringkan dengan dibentangkan", "Jangan setrika area cetak"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [ASH, BLACK, CHALK],
    images: [
      { src: "/images/hoodie-1.jpg", alt: "Hoodie Minimalis difoto dari belakang" },
      { src: "/images/hoodie-2.jpg", alt: "Konstruksi fleece dalam posisi datar" },
    ],
    has3d: true,
    model3d: "silhouette",
    isNew: true,
    featured: true,
  },
  {
    id: "p-04",
    slug: "architectural-jacket",
    name: "Jaket Arsitektural",
    price: 1800000,
    category: "jackets",
    tagline: "Dibangun seperti struktur.",
    description:
      "Potongan luaran kami yang paling sculptural. Denim kaku 14 oz dipotong panel sehingga plaket depan jatuh dalam satu garis utuh, dengan kerah korduroi yang menambahkan satu kontras yang disengaja. Seiring waktu kain mencatat cara Anda memakainya — jaket ini tidak pernah benar-benar sama dua kali.",
    details: [
      "Denim kaku 14 oz, potongan panel",
      "Kerah korduroi kontras",
      "Titik tarik dengan jahitan penguat",
      "Perangkat keras tembaga di seluruh bagian",
    ],
    material: "100% denim tepi tenun katun, 14 oz; kerah korduroi katun",
    care: ["Cuci jarang, air dingin", "Balik sisi dalam", "Keringkan dengan digantung, jauh dari sinar matahari", "Jangan pakai pemutih"],
    sizes: ["S", "M", "L", "XL"],
    colors: [BLACK, ASH],
    images: [
      { src: "/images/jacket-1.jpg", alt: "Jaket Arsitektural pada hanger dengan latar hitam" },
      { src: "/images/jacket-2.jpg", alt: "Koleksi luaran bergantung di rak" },
    ],
    has3d: true,
    model3d: "outerwear",
    isNew: false,
    featured: true,
  },
  {
    id: "p-05",
    slug: "relaxed-tailored-pants",
    name: "Celana Jahit Santai",
    price: 950000,
    category: "pants",
    tagline: "Garis jahit yang dilonggarkan.",
    description:
      "Tata jahit yang dibongkar lalu disusun kembali dengan ruang untuk bergerak. Satu lipatan depan membuka kaki menjadi jatuh yang lurus dan bersih, sementara pinggang dipotong sedikit tinggi agar siluet tetap panjang. Tepi disetrika, tanpa merek yang terlihat.",
    details: [
      "Satu lipatan depan",
      "Pinggang tinggi dengan penutup tersembunyi",
      "Saku samping miring",
      "Lipatan tengah yang disetrika",
    ],
    material: "68% viscose, 30% wol, 2% elastane",
    care: ["Disarankan dry clean", "Uapi untuk melepas kusut", "Jangan pakai pemutih", "Setrika suhu dingin"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: [CHALK, BLACK, ASH],
    images: [
      { src: "/images/pants-1.jpg", alt: "Celana Jahit Santai difoto di studio" },
    ],
    has3d: false,
    isNew: false,
    featured: true,
  },
  {
    id: "p-06",
    slug: "essential-tank-top",
    name: "Tank Top Esensial",
    price: 350000,
    category: "tees",
    tagline: "Yang paling sedikit, dan tidak lebih.",
    description:
      "Jersey rib dengan lubang lengan dalam dan garis leher yang duduk tepat di tempatnya. Dipotong rapat tetapi tidak pernah ketat, diselesaikan dengan bisban halus di setiap tepi. Dirancang untuk panas, untuk berlapis, dan untuk ruang di antaranya.",
    details: [
      "Jersey berusuk halus yang kembali ke bentuknya",
      "Garis leher dan lubang lengan dibisban",
      "Ujung bawah lurus",
      "Dipotong rapat ke badan",
    ],
    material: "95% katun organik, 5% elastane, 220 g/m²",
    care: ["Cuci dengan air dingin", "Jangan diperas", "Keringkan dengan dibentangkan di tempat teduh", "Setrika suhu dingin"],
    sizes: ["XS", "S", "M", "L"],
    colors: [BLACK, CHALK],
    images: [
      { src: "/images/tank-1.jpg", alt: "Tank Top Esensial dikenakan sebagai lapisan dasar" },
      { src: "/images/knit-2.jpg", alt: "Garmen di rak atelier", position: "50% 35%", zoom: 1.35 },
    ],
    has3d: false,
    isNew: false,
    featured: false,
  },
  {
    id: "p-07",
    slug: "monochrome-cap",
    name: "Topi Monokrom",
    price: 400000,
    category: "accessories",
    tagline: "Satu warna. Satu garis.",
    description:
      "Enam panel katun twill yang sudah dicuci, tanpa pemutih dan tanpa pewarna bila memungkinkan, ditutup dengan gesper logam di belakang. Visornya sudah melengkung dan tetap begitu. Tanpa logo, tanpa bordir — hanya label di bagian dalam.",
    details: [
      "Enam panel katun twill yang sudah dicuci",
      "Visor melengkung",
      "Pengatur logam dengan tali tenun",
      "Mahkota tanpa kerangka",
    ],
    material: "100% katun twill yang sudah dicuci",
    care: ["Bersihkan dengan cara dilap", "Jangan dicuci dengan mesin", "Keringkan dengan diangin-anginkan", "Jangan pakai pemutih"],
    sizes: ["SATU UKURAN"],
    colors: [BLACK, CHALK, ASH],
    images: [
      { src: "/images/cap-1.jpg", alt: "Detail Topi Monokrom dalam katun yang sudah dicuci" },
      { src: "/images/cap-2.jpg", alt: "Topi Monokrom difoto dengan latar putih" },
    ],
    has3d: false,
    isNew: true,
    featured: false,
  },
  {
    id: "p-08",
    slug: "premium-knitwear",
    name: "Rajut Premium",
    price: 1250000,
    category: "jackets",
    tagline: "Hangat tanpa berat.",
    description:
      "Dirajut dengan jarum halus dari campuran merino lembut, dengan tusuk terbuka yang bernapas. Jatuhnya mengalir dan tepinya dibiarkan sebagaimana dirajut — ketidaksempurnaan kecil yang membuatnya manusiawi. Berlapis di bawah luaran atau berdiri sendiri.",
    details: [
      "Rajut terbuka jarum halus",
      "Campuran merino dengan elastisitas alami",
      "Garis leher diselesaikan dengan tangan",
      "Jatuh longgar dan mengalir",
    ],
    material: "70% wol merino ekstra halus, 30% poliamida daur ulang",
    care: ["Cuci tangan dengan air dingin", "Jangan diperas", "Keringkan dengan dibentangkan", "Simpan dengan dilipat"],
    sizes: ["S", "M", "L"],
    colors: [CHALK, BLACK, ASH],
    images: [
      { src: "/images/knit-1.jpg", alt: "Rajut Premium bergantung di dinding pucat" },
      { src: "/images/knit-2.jpg", alt: "Garmen rajut di rak pakaian" },
    ],
    has3d: true,
    model3d: "tailored",
    isNew: false,
    featured: false,
  },
];

export const featuredProducts = products.filter((product) => product.featured);

export const newArrivals = products.filter((product) => product.isNew);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (item) => item.id !== product.id && item.category === product.category,
  );
  const others = products.filter(
    (item) => item.id !== product.id && item.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function countByCategory(category: string): number {
  if (category === "all") return products.length;
  return products.filter((product) => product.category === category).length;
}

/**
 * Pencarian sederhana di sisi klien atas nama, tagline, deskripsi, bahan,
 * dan kategori. Dipakai panel pencarian di header serta halaman /shop.
 */
export function searchProducts(term: string, limit?: number): Product[] {
  const needle = term.trim().toLowerCase();
  if (!needle) return [];

  const matches = products.filter((product) => {
    const categoryLabel =
      categories.find((entry) => entry.id === product.category)?.label ?? "";
    return [product.name, product.tagline, product.description, product.material, categoryLabel]
      .join(" ")
      .toLowerCase()
      .includes(needle);
  });

  return typeof limit === "number" ? matches.slice(0, limit) : matches;
}
