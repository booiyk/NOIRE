import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Preloader } from "@/components/ui/Preloader";
import { RouteCurtain } from "@/components/ui/RouteCurtain";

const display = localFont({
  src: [
    { path: "../public/fonts/cormorant-variable.woff2", weight: "300 700", style: "normal" },
    { path: "../public/fonts/cormorant-variable-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Times New Roman", "Georgia", "serif"],
  preload: true,
});

const sans = localFont({
  src: [{ path: "../public/fonts/inter-variable.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noire.studio"),
  title: {
    default: "NOIRÉ — Sedikit, tapi berbeda.",
    template: "%s — NOIRÉ",
  },
  description:
    "NOIRÉ adalah rumah mode pakaian premium dan streetwear kontemporer yang dibangun di atas esensial monokrom. Bentuk mengikuti identitas.",
  keywords: ["NOIRÉ", "fashion premium", "streetwear kontemporer", "monokrom", "pakaian minimalis"],
  openGraph: {
    title: "NOIRÉ — Sedikit, tapi berbeda.",
    description: "Esensial masa kini. Ekspresi yang tak lekang waktu.",
    type: "website",
    images: [{ url: "/images/editorial-01.jpg", width: 1500, height: 1875, alt: "Kampanye NOIRÉ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOIRÉ — Sedikit, tapi berbeda.",
    description: "Esensial masa kini. Ekspresi yang tak lekang waktu.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
        <Preloader />
        <RouteCurtain />
        <a
          href="#main"
          className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Lompat ke konten
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <div aria-hidden className="grain-overlay" />
      </body>
    </html>
  );
}
