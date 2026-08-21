import { r as __toESM } from "../_runtime.mjs";
import { a as mugs, n as cn, r as formatPrice } from "./mugs-C_CzEnyV.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-slot+react.mjs";
import { t as Button } from "./button-Cm3EtXtR.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useCart } from "./cart-yKmuUZtl.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as ArrowLeft, r as ShoppingBag, s as Check } from "../_libs/lucide-react.mjs";
import { t as Route } from "./mug._mugId-eHLbFq6S.mjs";
import { t as MugCard } from "./mug-card-C8uh5Q2E.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mug._mugId-DuvCx94r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AddToCart({ mug }) {
	const add = useCart((s) => s.add);
	const inCart = useCart((s) => s.items).some((i) => i.mugId === mug.id);
	const [justAdded, setJustAdded] = (0, import_react.useState)(false);
	const soldOut = mug.inStock < 1;
	function handleAdd() {
		if (soldOut) return;
		add(mug.id);
		setJustAdded(true);
		toast.success(`${mug.name} added to cart`);
		window.setTimeout(() => setJustAdded(false), 1600);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		size: "lg",
		className: "w-full sm:w-auto sm:min-w-[12rem]",
		disabled: soldOut,
		onClick: handleAdd,
		children: soldOut ? "Sold out" : justAdded || inCart ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), justAdded ? "Added" : "In cart"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-4 w-4" }), "Add to cart"] })
	});
}
function MugGallery({ name, images }) {
	const [active, setActive] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden rounded-[var(--radius-xl)] border border-border bg-bg-warm shadow-soft",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "aspect-square sm:aspect-[4/5]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: images[active],
					alt: `${name} — side ${active + 1}`,
					className: "h-full w-full object-cover"
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-3",
			children: images.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setActive(i),
				className: cn("overflow-hidden rounded-[var(--radius-md)] border-2 transition-colors", active === i ? "border-clay" : "border-transparent opacity-80 hover:opacity-100"),
				"aria-label": `Show side ${i + 1}`,
				"aria-pressed": active === i,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src,
					alt: "",
					className: "aspect-square w-full object-cover"
				})
			}, src))
		})]
	});
}
function MugDetailPage() {
	const mug = Route.useLoaderData();
	const related = mugs.filter((m) => m.id !== mug.id).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-clay-deep",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "All mugs"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MugGallery, {
					name: mug.name,
					images: mug.images
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold uppercase tracking-[0.16em] text-clay",
							children: [
								mug.category,
								" · ",
								mug.size
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl",
							children: mug.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-lg text-ink-soft",
							children: mug.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 font-display text-3xl text-clay-deep",
							children: formatPrice(mug.price)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-base leading-relaxed text-ink-soft",
							children: mug.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-8 grid gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs font-semibold uppercase tracking-wide text-muted",
									children: "Size"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-sm text-ink capitalize",
									children: mug.complexity.size
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs font-semibold uppercase tracking-wide text-muted",
									children: "Decoration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-sm text-ink capitalize",
									children: mug.complexity.decoration
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs font-semibold uppercase tracking-wide text-muted",
									children: "Handle"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-sm text-ink capitalize",
									children: mug.complexity.handle
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-wide text-muted",
								children: "Techniques"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 flex flex-wrap gap-2",
								children: mug.techniques.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "rounded-full border border-border bg-bg-warm px-3 py-1 text-xs font-medium text-ink-soft",
									children: t
								}, t))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-col gap-3 sm:flex-row sm:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddToCart, { mug }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: mug.inStock > 0 ? "Only one available — this exact piece" : "This piece has sold"
							})]
						})
					]
				})]
			}),
			related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-16 border-t border-border pt-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-ink",
					children: "More from the kiln"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: related.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MugCard, { mug: m }, m.id))
				})]
			})
		]
	});
}
//#endregion
export { MugDetailPage as component };
