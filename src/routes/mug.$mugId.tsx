import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AddToCart } from "@/components/add-to-cart";
import { MugGallery } from "@/components/mug-gallery";
import { MugCard } from "@/components/mug-card";
import { formatPrice, getMug, mugs } from "@/data/mugs";
import {
  SITE_NAME,
  absoluteUrl,
  breadcrumbJsonLd,
  jsonLdScript,
  mugDescription,
  mugTitle,
  productJsonLd,
  socialMeta,
} from "@/lib/seo";

export const Route = createFileRoute("/mug/$mugId")({
  loader: ({ params }) => {
    const mug = getMug(params.mugId);
    if (!mug) throw notFound();
    return mug;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: `Mug not found · ${SITE_NAME}` }],
      };
    }
    const mug = loaderData;
    const title = mugTitle(mug);
    const description = mugDescription(mug);
    const path = `/mug/${mug.id}`;
    return {
      meta: [
        ...socialMeta({
          title,
          description,
          path,
          image: mug.images[0],
          type: "product",
        }),
        { name: "product:price:amount", content: String(mug.price) },
        { name: "product:price:currency", content: "USD" },
        {
          name: "keywords",
          content: `${mug.name}, handmade mug, ceramic mug, ${mug.category} pottery, ${SITE_NAME}`,
        },
      ],
      links: [{ rel: "canonical", href: absoluteUrl(path) }],
      scripts: [
        jsonLdScript(productJsonLd(mug)),
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Shop", path: "/" },
            { name: mug.name, path },
          ]),
        ),
      ],
    };
  },
  component: MugDetailPage,
});

function MugDetailPage() {
  const mug = Route.useLoaderData();
  const related = mugs.filter((m) => m.id !== mug.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link
              to="/"
              className="font-medium text-ink-soft transition-colors hover:text-accent-deep"
            >
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink" aria-current="page">
            {mug.name}
          </li>
        </ol>
      </nav>

      <Link
        to="/"
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-accent-deep"
      >
        <ArrowLeft className="h-4 w-4" />
        All mugs
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <MugGallery name={mug.name} images={mug.images} />

        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
            {mug.category} · {mug.size}
          </p>
          <h1 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
            {mug.name}
          </h1>
          <p className="mt-2 text-lg text-ink-soft">{mug.tagline}</p>
          <p className="mt-5 font-display text-3xl text-accent-deep">
            {formatPrice(mug.price)}
          </p>

          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            {mug.description}
          </p>

          <dl className="mt-8 grid gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                Size
              </dt>
              <dd className="mt-1 text-sm text-ink capitalize">
                {mug.complexity.size}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                Decoration
              </dt>
              <dd className="mt-1 text-sm text-ink capitalize">
                {mug.complexity.decoration}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                Handle
              </dt>
              <dd className="mt-1 text-sm text-ink capitalize">
                {mug.complexity.handle}
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Techniques
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {mug.techniques.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border bg-bg-warm px-3 py-1 text-xs font-medium text-ink-soft"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AddToCart mug={mug} />
            <p className="text-sm text-muted">
              {mug.inStock > 0
                ? "Only one available — this exact piece"
                : "This piece has sold"}
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="font-display text-2xl text-ink">More from the kiln</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((m) => (
              <MugCard key={m.id} mug={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
