"use client";

import { useEffect, useState } from "react";

/**
 * Mengembalikan true setelah komponen ter-mount di klien.
 * Dipakai untuk mencegah hydration mismatch pada data localStorage
 * (keranjang, wishlist) dan pada nilai yang bergantung pada viewport.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
