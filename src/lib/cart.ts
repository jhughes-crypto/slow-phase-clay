import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Mug } from "@/data/mugs";

export type CartItem = {
  mugId: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (mugId: string, qty?: number) => void;
  remove: (mugId: string) => void;
  setQty: (mugId: string, qty: number) => void;
  clear: () => void;
  count: () => number;
  subtotal: (catalog: Mug[]) => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (mugId, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.mugId === mugId);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.mugId === mugId
                  ? { ...i, quantity: Math.min(i.quantity + qty, 1) }
                  : i,
              ),
            };
          }
          return { items: [...s.items, { mugId, quantity: Math.min(qty, 1) }] };
        }),
      remove: (mugId) =>
        set((s) => ({ items: s.items.filter((i) => i.mugId !== mugId) })),
      setQty: (mugId, qty) =>
        set((s) => {
          if (qty <= 0) {
            return { items: s.items.filter((i) => i.mugId !== mugId) };
          }
          return {
            items: s.items.map((i) =>
              i.mugId === mugId ? { ...i, quantity: Math.min(qty, 1) } : i,
            ),
          };
        }),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((n, i) => n + i.quantity, 0),
      subtotal: (catalog) =>
        get().items.reduce((sum, i) => {
          const mug = catalog.find((m) => m.id === i.mugId);
          return sum + (mug ? mug.price * i.quantity : 0);
        }, 0),
    }),
    { name: "clay-and-kiln-cart" },
  ),
);
