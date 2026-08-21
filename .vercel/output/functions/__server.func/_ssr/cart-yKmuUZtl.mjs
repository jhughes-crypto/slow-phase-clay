import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-yKmuUZtl.js
var useCart = create()(persist((set, get) => ({
	items: [],
	add: (mugId, qty = 1) => set((s) => {
		if (s.items.find((i) => i.mugId === mugId)) return { items: s.items.map((i) => i.mugId === mugId ? {
			...i,
			quantity: Math.min(i.quantity + qty, 1)
		} : i) };
		return { items: [...s.items, {
			mugId,
			quantity: Math.min(qty, 1)
		}] };
	}),
	remove: (mugId) => set((s) => ({ items: s.items.filter((i) => i.mugId !== mugId) })),
	setQty: (mugId, qty) => set((s) => {
		if (qty <= 0) return { items: s.items.filter((i) => i.mugId !== mugId) };
		return { items: s.items.map((i) => i.mugId === mugId ? {
			...i,
			quantity: Math.min(qty, 1)
		} : i) };
	}),
	clear: () => set({ items: [] }),
	count: () => get().items.reduce((n, i) => n + i.quantity, 0),
	subtotal: (catalog) => get().items.reduce((sum, i) => {
		const mug = catalog.find((m) => m.id === i.mugId);
		return sum + (mug ? mug.price * i.quantity : 0);
	}, 0)
}), { name: "clay-and-kiln-cart" }));
//#endregion
export { useCart as t };
