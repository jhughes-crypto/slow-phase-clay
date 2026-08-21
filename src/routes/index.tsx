import { useEffect, useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { MugCard } from "@/components/mug-card";
import { categories, mugs, type MugCategory } from "@/data/mugs";
import { useCart } from "@/lib/cart";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  jsonLdScript,
  organizationJsonLd,
  socialMeta,
  storeJsonLd,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

type ShopSearch = {
  paid?: boolean;
};

export const Route = createFileRoute("/")({
  validateSearch: (raw: Record<string, unknown>): ShopSearch => ({
    paid: raw.paid === "1" || raw.paid === true ? true : undefined,
  }),
  head: () => ({
    meta: [
      ...socialMeta({
        title: `${SITE_NAME} — Handmade Pottery Mugs`,
        description: SITE_DESCRIPTION,
        path: "/",
      }),
      {
        name: "keywords",
        content:
          "handmade pottery mugs, ceramic mugs, wheel thrown mugs, studio pottery, Slow Phase Clay, one of a kind mug",
      },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [jsonLdScript(organizationJsonLd()), jsonLdScript(storeJsonLd())],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [filter, setFilter] = useState<MugCategory | "all">("all");
  const { paid } = Route.useSearch();
  const navigate = useNavigate();
  const clear = useCart((s) => s.clear);

  useEffect(() => {
    if (!paid) return;
    clear();
    toast.success("Thank you — payment received. I’ll pack your mug with care.");
    void navigate({ to: "/", search: {}, replace: true });
  }, [paid, clear, navigate]);

  const visible = useMemo(
    () =>
      filter === "all" ? mugs : mugs.filter((m) => m.category === filter),
    [filter],
  );

  const pieceWord = mugs.length === 1 ? "piece" : "pieces";

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-bg-warm grain">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">
              Slow Phase Clay · studio pottery
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.1] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.25rem]">
              Handmade pottery mugs, one clay at a time
            </h1>
            <p className="mt-5 max-w-xl text-base text-ink-soft sm:text-lg">
              {mugs.length} unique {pieceWord} from the current firing. Flip each
              mug to see both sides. More pieces join the shelf as they leave the
              kiln.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted">
              <span className="rounded-full border border-border bg-surface px-3 py-1.5">
                Wheel thrown
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1.5">
                Food-safe glaze
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1.5">
                One of a kind
              </span>
            </div>
          </div>
          {mugs.length > 0 && (
            <div className="relative hidden lg:block">
              <div className="grid grid-cols-2 gap-3">
                {mugs.slice(0, 4).map((m, i) => (
                  <div
                    key={m.id}
                    className={cn(
                      "overflow-hidden rounded-[var(--radius-lg)] border border-border shadow-soft",
                      i % 2 === 1 && "mt-8",
                    )}
                  >
                    <img
                      src={m.images[0]}
                      alt={`${m.name} handmade pottery mug by ${SITE_NAME}`}
                      className="aspect-[4/5] w-full object-cover"
                      width={480}
                      height={600}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              Current collection
            </h2>
            <p className="mt-1 text-sm text-muted">
              {visible.length} {visible.length === 1 ? "piece" : "pieces"} ·
              each sold once
            </p>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter by style"
          >
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={cn(
                  "h-10 rounded-full border px-4 text-sm font-medium transition-colors",
                  filter === c.id
                    ? "border-accent bg-accent text-accent-fg"
                    : "border-border bg-surface text-ink-soft hover:border-border-strong hover:text-ink",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((mug) => (
            <MugCard key={mug.id} mug={mug} />
          ))}
        </div>
      </section>
    </div>
  );
}
