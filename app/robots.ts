import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Halaman favorit hanya berisi data localStorage pengunjung.
        disallow: ["/wishlist"],
      },
    ],
    sitemap: "https://noire.studio/sitemap.xml",
    host: "https://noire.studio",
  };
}
