import type { Mug } from "@/data/mugs";
import { formatPrice, mugs } from "@/data/mugs";

/** Set VITE_SITE_URL in production (e.g. https://slowphaseclay.com). */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ||
  "https://slowphaseclay.com"
).replace(/\/$/, "");

export const SITE_NAME = "Slow Phase Clay";
export const SITE_TAGLINE = "Handmade pottery mugs, one of a kind";
export const SITE_DESCRIPTION =
  "Slow Phase Clay makes one-of-a-kind wheel-thrown pottery mugs — floral, botanical, landscape, and cityscape pieces from a small studio kiln. Flip each mug to see both sides.";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}

export function mugUrl(id: string): string {
  return absoluteUrl(`/mug/${id}`);
}

export function mugDescription(mug: Mug): string {
  const base = mug.description.trim();
  const clipped =
    base.length > 155 ? `${base.slice(0, 152).replace(/\s+\S*$/, "")}…` : base;
  return `${mug.name} — ${mug.tagline}. ${clipped} ${formatPrice(mug.price)} handmade pottery mug from ${SITE_NAME}.`;
}

export function mugTitle(mug: Mug): string {
  return `${mug.name} · Handmade Mug · ${SITE_NAME}`;
}

type MetaEntry =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

/** Shared Open Graph + Twitter tags for a page. */
export function socialMeta(opts: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "product";
}): MetaEntry[] {
  const url = absoluteUrl(opts.path ?? "/");
  const image = absoluteUrl(opts.image ?? defaultOgImage());
  return [
    { title: opts.title },
    { name: "description", content: opts.description },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:type", content: opts.type === "product" ? "product" : "website" },
    { property: "og:title", content: opts.title },
    { property: "og:description", content: opts.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: `${SITE_NAME} — handmade pottery mugs` },
    { property: "og:locale", content: "en_US" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: opts.title },
    { name: "twitter:description", content: opts.description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: `${SITE_NAME} — handmade pottery mugs` },
  ];
}

export function defaultOgImage(): string {
  return "/og.jpg";
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    logo: absoluteUrl("/favicon.svg"),
  };
}

export function storeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: absoluteUrl(defaultOgImage()),
    priceRange: "$30–$45",
    currenciesAccepted: "USD",
    paymentAccepted: "Credit Card",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Handmade pottery mugs",
      itemListElement: mugs.map((mug, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: mugUrl(mug.id),
        name: mug.name,
      })),
    },
  };
}

export function productJsonLd(mug: Mug) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: mug.name,
    description: mug.description,
    image: mug.images.map((src) => absoluteUrl(src)),
    sku: mug.id,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    category: `Handmade pottery / ${mug.category}`,
    material: "Ceramic",
    offers: {
      "@type": "Offer",
      url: mugUrl(mug.id),
      priceCurrency: "USD",
      price: mug.price.toFixed(2),
      availability:
        mug.inStock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    },
  };
}

export function breadcrumbJsonLd(
  crumbs: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function jsonLdScript(data: unknown) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify(data),
  };
}
