"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { useCartCount, useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useHydrated } from "@/lib/use-hydrated";
import { EASE } from "@/lib/motion";

const links = [
  { href: "/shop", label: "Toko" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cartCount = useCartCount();
  const wishlistCount = useWishlistStore((state) => state.ids.length);
  const openCart = useCartStore((state) => state.open);
  const hydrated = useHydrated();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Cmd/Ctrl + K membuka pencarian dari mana pun di situs.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <AnnouncementBar collapsed={scrolled} />

        <div
          className={`transition-all duration-500 ease-editorial ${
            !isHome || scrolled
              ? "border-b border-rule bg-paper"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 md:h-20 lg:h-[88px] lg:px-12">
            {/* Navigasi kiri / tombol menu mobile */}
            <div className="flex items-center gap-8">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Buka menu"
                aria-expanded={menuOpen}
                className="flex flex-col gap-[5px] py-2 lg:hidden"
              >
                <span className="block h-px w-6 bg-ink" />
                <span className="block h-px w-6 bg-ink" />
              </button>

              <nav aria-label="Utama" className="hidden items-center gap-9 lg:flex">
                {links.map((link) => {
                  const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      data-active={active}
                      className="link-line label text-ink/70 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Wordmark */}
            <Link
              href="/"
              aria-label="NOIRÉ — beranda"
              className="font-display text-[1.32rem] leading-none tracking-[0.44em] text-ink md:text-[1.5rem]"
            >
              NOIRÉ
            </Link>

            {/* Aksi kanan */}
            <div className="flex items-center justify-end gap-5 md:gap-7">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Cari koleksi"
                aria-haspopup="dialog"
                aria-expanded={searchOpen}
                aria-keyshortcuts="Meta+K Control+K"
                className="text-ink/70 transition-colors hover:text-ink"
              >
                <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <circle cx="8.6" cy="8.6" r="6.1" stroke="currentColor" strokeWidth="1.1" />
                  <path d="M13.2 13.2 18 18" stroke="currentColor" strokeWidth="1.1" />
                </svg>
              </button>

              <Link
                href="/wishlist"
                aria-label={`Favorit${hydrated && wishlistCount > 0 ? ` (${wishlistCount})` : ""}`}
                className="relative text-ink/70 transition-colors hover:text-ink"
              >
                <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <path
                    d="M10 17s-6.6-4.1-6.6-8.2A3.6 3.6 0 0 1 10 6.1a3.6 3.6 0 0 1 6.6 2.7C16.6 12.9 10 17 10 17Z"
                    stroke="currentColor"
                    strokeWidth="1.1"
                  />
                </svg>
                {hydrated && wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-3.5 min-w-3.5 items-center justify-center bg-ink px-1 text-[0.5rem] font-medium leading-none text-paper">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={openCart}
                aria-label={`Buka keranjang${hydrated && cartCount > 0 ? ` (${cartCount})` : ""}`}
                className="relative flex items-center gap-2 text-ink/70 transition-colors hover:text-ink"
              >
                <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <path d="M4.4 6.2h11.2l-1 10.1H5.4L4.4 6.2Z" stroke="currentColor" strokeWidth="1.1" />
                  <path d="M7.4 6.2V5a2.6 2.6 0 1 1 5.2 0v1.2" stroke="currentColor" strokeWidth="1.1" />
                </svg>
                <span className="label hidden md:inline">Keranjang</span>
                <span className="label tabular-nums">{hydrated ? `(${cartCount})` : "(0)"}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu mobile layar penuh */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[80] bg-paper lg:hidden"
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduced ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.62, ease: EASE }}
          >
            <div className="flex h-full flex-col">
              <div className="flex h-16 items-center justify-between px-5">
                <span className="font-display text-[1.2rem] tracking-[0.4em]">NOIRÉ</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Tutup menu"
                  className="label flex items-center gap-2 py-2"
                >
                  Tutup
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.1" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Seluler" className="flex flex-1 flex-col justify-center gap-2 px-5">
                {[{ href: "/", label: "Beranda" }, ...links, { href: "/wishlist", label: "Favorit" }].map(
                  (link, index) => (
                    <motion.div
                      key={link.href}
                      initial={reduced ? undefined : { opacity: 0, y: 22 }}
                      animate={reduced ? undefined : { opacity: 1, y: 0, transition: { delay: 0.12 + index * 0.06, duration: 0.7, ease: EASE } }}
                      className="border-b border-rule py-4"
                    >
                      <Link
                        href={link.href}
                        className="flex items-baseline justify-between"
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="font-display text-[2.4rem] leading-none">{link.label}</span>
                        <span className="label text-ash">{String(index + 1).padStart(2, "0")}</span>
                      </Link>
                    </motion.div>
                  ),
                )}
              </nav>

              <div className="px-5 pb-10 pt-6">
                <p className="label text-ash">Sedikit, tapi berbeda.</p>
                <p className="mt-3 text-sm text-ink/60">hello@noire.studio</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
