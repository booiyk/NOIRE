export type CategoryId = "tees" | "shirts" | "jackets" | "pants" | "accessories";

export interface Category {
  id: CategoryId;
  label: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  /** object-position untuk komposisi potongan foto */
  position?: string;
  /** perbesaran (crop) untuk mengarahkan fokus komposisi */
  zoom?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: CategoryId;
  tagline: string;
  description: string;
  details: string[];
  material: string;
  care: string[];
  sizes: string[];
  colors: ProductColor[];
  images: ProductImage[];
  /** Menentukan apakah produk memiliki tampilan 3D interaktif */
  has3d: boolean;
  /** Varian bentuk objek 3D */
  model3d?: "silhouette" | "outerwear" | "tailored" | "tshirt";
  isNew: boolean;
  featured: boolean;
}

export interface CartLine {
  key: string;
  productId: string;
  size: string;
  color: string;
  qty: number;
}

export interface CartLineDetailed extends CartLine {
  product: Product;
  lineTotal: number;
}
