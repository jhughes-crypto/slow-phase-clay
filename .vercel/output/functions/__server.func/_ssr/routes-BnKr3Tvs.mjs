import { r as __toESM } from "../_runtime.mjs";
import { a as mugs, n as cn, t as categories } from "./mugs-C_CzEnyV.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-slot+react.mjs";
import { t as MugCard } from "./mug-card-C8uh5Q2E.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BnKr3Tvs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ShopPage() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const visible = (0, import_react.useMemo)(() => filter === "all" ? mugs : mugs.filter((m) => m.category === filter), [filter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative overflow-hidden border-b border-border bg-bg-warm grain",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-[0.18em] text-clay",
						children: "Studio pottery · limited run"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-display text-4xl leading-[1.1] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.25rem]",
						children: "Mugs made by hand, one clay at a time"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-base text-ink-soft sm:text-lg",
						children: "Ten unique pieces from the current firing — floral vines, carved mountains, tropical leaves, and painted towns. Flip each mug to see both sides."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3 text-sm text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-border bg-surface px-3 py-1.5",
								children: "Wheel thrown"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-border bg-surface px-3 py-1.5",
								children: "Food-safe glaze"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-border bg-surface px-3 py-1.5",
								children: "$30–$45"
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative hidden lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3",
						children: mugs.slice(0, 4).map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("overflow-hidden rounded-[var(--radius-lg)] border border-border shadow-soft", i % 2 === 1 && "mt-8"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: m.images[0],
								alt: "",
								className: "aspect-[4/5] w-full object-cover"
							})
						}, m.id))
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-ink sm:text-3xl",
					children: "Current collection"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						visible.length,
						" ",
						visible.length === 1 ? "piece" : "pieces",
						" · each sold once"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					role: "tablist",
					"aria-label": "Filter by style",
					children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": filter === c.id,
						onClick: () => setFilter(c.id),
						className: cn("h-10 rounded-full border px-4 text-sm font-medium transition-colors", filter === c.id ? "border-clay bg-clay text-surface" : "border-border bg-surface text-ink-soft hover:border-border-strong hover:text-ink"),
						children: c.label
					}, c.id))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: visible.map((mug) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MugCard, { mug }, mug.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-border bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3",
				children: [
					{
						title: "Priced with care",
						body: "Every mug is $30–$45 in $5 steps, based on size, decoration density, and handle complexity."
					},
					{
						title: "Two sides, one story",
						body: "Open any piece to flip between both faces. What you see in photos is the mug that ships."
					},
					{
						title: "Ready for daily use",
						body: "Food-safe glaze, top-rack dishwasher friendly, microwave safe with gentle warming."
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg text-ink",
					children: item.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: item.body
				})] }, item.title))
			})
		})
	] });
}
//#endregion
export { ShopPage as component };
