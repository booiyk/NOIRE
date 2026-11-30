"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { lineKey } from "./format";
import type { CartLine } from "./types";

interface AddPayload {
  productId: string;
  size: string;
  color: string;
  qty?: number;
}

/** Nama warna dari keranjang yang tersimpan sebelum antarmuka diterjemahkan. */
const LEGACY_COLORS: Record<string, string> = {
  "Void Black": "Hitam Void",
  Chalk: "Kapur",
  "Ash Grey": "Abu",
  Black: "Hitam Void",
};

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  lastAdded: string | null;
  add: (payload: AddPayload) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  changeSize: (key: string, size: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      lastAdded: null,

      add: ({ productId, size, color, qty = 1 }) => {
        const key = lineKey(productId, size, color);
        const lines = [...get().lines];
        const existing = lines.findIndex((line) => line.key === key);

        if (existing >= 0) {
          lines[existing] = {
            ...lines[existing],
            qty: Math.min(lines[existing].qty + qty, 10),
          };
        } else {
          lines.push({ key, productId, size, color, qty: Math.min(qty, 10) });
        }

        set({ lines, lastAdded: key, isOpen: true });
      },

      remove: (key) => set({ lines: get().lines.filter((line) => line.key !== key) }),

      setQty: (key, qty) => {
        const next = Math.max(1, Math.min(qty, 10));
        set({
          lines: get().lines.map((line) => (line.key === key ? { ...line, qty: next } : line)),
        });
      },

      changeSize: (key, size) => {
        const lines = [...get().lines];
        const index = lines.findIndex((line) => line.key === key);
        if (index < 0) return;
        const line = lines[index];
        const nextKey = lineKey(line.productId, size, line.color);
        const duplicate = lines.findIndex((other) => other.key === nextKey);

        if (duplicate >= 0 && duplicate !== index) {
          lines[duplicate] = { ...lines[duplicate], qty: Math.min(lines[duplicate].qty + line.qty, 10) };
          lines.splice(index, 1);
        } else {
          lines[index] = { ...line, key: nextKey, size };
        }
        set({ lines });
      },

      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "noire.cart.v1",
      storage: createJSONStorage(() => localStorage),
      version: 2,
      // Keranjang versi lama menyimpan nama warna berbahasa Inggris.
      migrate: (persisted) => {
        const state = persisted as { lines?: CartLine[] } | undefined;
        const lines = (state?.lines ?? []).map((line) => {
          const color = LEGACY_COLORS[line.color] ?? line.color;
          return { ...line, color, key: lineKey(line.productId, line.size, color) };
        });
        return { lines } as unknown as CartState;
      },
      partialize: (state) => ({ lines: state.lines }) as unknown as CartState,
    },
  ),
);

export function useCartCount(): number {
  return useCartStore((state) => state.lines.reduce((total, line) => total + line.qty, 0));
}
