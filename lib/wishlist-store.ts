"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const ids = get().ids.includes(id)
          ? get().ids.filter((entry) => entry !== id)
          : [...get().ids, id];
        set({ ids });
      },
      has: (id) => get().ids.includes(id),
      clear: () => set({ ids: [] }),
    }),
    {
      name: "noire.wishlist.v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ ids: state.ids }) as unknown as WishlistState,
    },
  ),
);
