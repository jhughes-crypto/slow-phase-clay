import { a as mugs, r as formatPrice } from "./mugs-C_CzEnyV.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-slot+react.mjs";
import { t as Button } from "./button-Cm3EtXtR.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useCart } from "./cart-yKmuUZtl.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Minus, i as Plus, n as Trash2, r as ShoppingBag } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-Bxwl0rks.js
var import_jsx_runtime = require_jsx_runtime();
function CartPage() {
	const items = useCart((s) => s.items);
	const remove = useCart((s) => s.remove);
	const setQty = useCart((s) => s.setQty);
	const clear = useCart((s) => s.clear);
	const subtotal = useCart((s) => s.subtotal(mugs));
	const lines = items.map((item) => {
		const mug = mugs.find((m) => m.id === item.mugId);
		if (!mug) return null;
		return {
			item,
			mug
		};
	}).filter(Boolean);
	function checkout() {
		if (lines.length === 0) return;
		toast.success("Order received — we’ll email pickup details shortly.");
		clear();
	}
	if (lines.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg px-4 py-20 text-center sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 text-clay",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-5 font-display text-3xl text-ink",
				children: "Your cart is empty"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "Browse the collection and claim a one-of-a-kind mug before it’s gone."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-8",
				size: "lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: "Browse mugs"
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl text-ink sm:text-4xl",
				children: "Cart"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					lines.length,
					" ",
					lines.length === 1 ? "piece" : "pieces",
					" · each mug is unique"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-4",
					children: lines.map(({ item, mug }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col gap-4 rounded-[var(--radius-xl)] border border-border bg-surface p-4 shadow-soft sm:flex-row sm:items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/mug/$mugId",
								params: { mugId: mug.id },
								className: "shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-bg-warm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: mug.images[0],
									alt: mug.name,
									className: "h-28 w-28 object-cover sm:h-24 sm:w-24"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/mug/$mugId",
										params: { mugId: mug.id },
										className: "font-display text-lg text-ink hover:text-clay-deep",
										children: mug.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: mug.tagline
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium text-clay-deep",
										children: formatPrice(mug.price)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center rounded-[var(--radius-md)] border border-border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "inline-flex h-10 w-10 items-center justify-center text-ink-soft hover:text-ink",
											"aria-label": "Decrease quantity",
											onClick: () => setQty(mug.id, item.quantity - 1),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 text-center text-sm font-medium tabular-nums",
											children: item.quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "inline-flex h-10 w-10 items-center justify-center text-ink-soft hover:text-ink disabled:opacity-40",
											"aria-label": "Increase quantity",
											disabled: true,
											title: "One of a kind — only one available",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] text-muted hover:bg-bg-warm hover:text-danger",
									"aria-label": `Remove ${mug.name}`,
									onClick: () => {
										remove(mug.id);
										toast.message(`${mug.name} removed`);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							})
						]
					}, mug.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "h-fit rounded-[var(--radius-xl)] border border-border bg-surface p-6 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl text-ink",
							children: "Order summary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-ink-soft",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-ink",
									children: formatPrice(subtotal)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-ink-soft",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shipping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Calculated at pickup" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex justify-between border-t border-border pt-4 font-display text-xl text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-clay-deep tabular-nums",
								children: formatPrice(subtotal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-6 w-full",
							size: "lg",
							onClick: checkout,
							children: "Request order"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-center text-xs text-muted",
							children: "Demo checkout — no payment is processed"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "mt-2 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								children: "Continue shopping"
							})
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { CartPage as component };
