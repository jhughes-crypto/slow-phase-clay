import { r as __toESM } from "../_runtime.mjs";
import { n as cn, r as formatPrice } from "./mugs-C_CzEnyV.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-slot+react.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mug-card-C8uh5Q2E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MugCard({ mug }) {
	const [side, setSide] = (0, import_react.useState)(0);
	const image = mug.images[side] ?? mug.images[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-soft transition-shadow duration-200 hover:shadow-lift",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/mug/$mugId",
			params: { mugId: mug.id },
			className: "relative block aspect-[4/5] overflow-hidden bg-bg-warm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: image,
					alt: `${mug.name} — side ${side + 1}`,
					className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
					loading: "lazy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink-soft backdrop-blur-sm",
					children: mug.category
				}),
				mug.inStock < 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute inset-0 flex items-center justify-center bg-ink/40 text-sm font-medium text-surface",
					children: "Sold out"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-3 p-4 sm:p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/mug/$mugId",
					params: { mugId: mug.id },
					className: "font-display text-lg leading-snug text-ink hover:text-clay-deep sm:text-xl",
					children: mug.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: mug.tagline
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "shrink-0 font-display text-lg text-clay-deep",
					children: formatPrice(mug.price)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-auto flex items-center justify-between gap-2 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1.5",
					role: "group",
					"aria-label": "View mug sides",
					children: mug.images.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSide(i),
						className: cn("h-8 min-w-8 rounded-[var(--radius-sm)] border px-2 text-xs font-medium transition-colors", side === i ? "border-clay bg-clay text-surface" : "border-border bg-surface-2 text-ink-soft hover:border-border-strong"),
						"aria-pressed": side === i,
						children: ["Side ", i + 1]
					}, i))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/mug/$mugId",
					params: { mugId: mug.id },
					className: "text-sm font-medium text-clay-deep underline-offset-4 hover:underline",
					children: "Details"
				})]
			})]
		})]
	});
}
//#endregion
export { MugCard as t };
