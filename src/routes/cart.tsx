import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  SHIPPING,
  SALES_TAX,
  orderTotal,
  shippingSummary,
} from "@/data/commerce";
import { formatPrice, mugs } from "@/data/mugs";
import { useCart } from "@/lib/cart";
import { SITE_NAME, absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: `Your cart · ${SITE_NAME}` },
      {
        name: "description",
        content: `Review handmade pottery mugs in your ${SITE_NAME} cart before checkout.`,
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/cart") }],
  }),
  component: CartPage,
});

function CartPage() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const setQty = useCart((s) => s.setQty);
  const clear = useCart((s) => s.clear);
  const subtotal = useCart((s) => s.subtotal(mugs));
  const mugCount = items.reduce((n, i) => n + i.quantity, 0);
  const { boxes, shipping, tax, total } = orderTotal(subtotal, mugCount);
  const packLine = shippingSummary(mugCount);
  const [busy, setBusy] = useState(false);

  const lines = items
    .map((item) => {
      const mug = mugs.find((m) => m.id === item.mugId);
      if (!mug) return null;
      return { item, mug };
    })
    .filter(Boolean) as {
    item: { mugId: string; quantity: number };
    mug: (typeof mugs)[number];
  }[];

  async function checkout() {
    if (busy || lines.length === 0) return;
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map(({ mug }) => ({ mugId: mug.id, quantity: 1 })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Could not start checkout");
      }
      window.location.assign(data.url);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not start checkout");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
        Your cart
      </h1>
      <p className="mt-2 text-sm text-muted">
        {lines.length} {lines.length === 1 ? "piece" : "pieces"} · each mug is
        one of a kind
      </p>

      {lines.length === 0 ? (
        <div className="mt-12 rounded-[var(--radius-xl)] border border-dashed border-border bg-surface px-6 py-16 text-center">
          <ShoppingBag
            className="mx-auto h-10 w-10 text-muted"
            strokeWidth={1.5}
          />
          <p className="mt-4 font-display text-xl text-ink">Cart is empty</p>
          <p className="mt-2 text-sm text-muted">
            Browse the firing and add a mug you love.
          </p>
          <Button asChild className="mt-6" size="lg">
            <Link to="/">Shop mugs</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {lines.map(({ item, mug }) => (
            <div
              key={mug.id}
              className="flex gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-3 sm:p-4"
            >
              <Link
                to="/mug/$mugId"
                params={{ mugId: mug.id }}
                className="shrink-0 overflow-hidden rounded-[var(--radius-md)] border border-border"
              >
                <img
                  src={mug.images[0]}
                  alt={`${mug.name} handmade pottery mug`}
                  className="h-24 w-20 object-cover sm:h-28 sm:w-24"
                  width={96}
                  height={112}
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      to="/mug/$mugId"
                      params={{ mugId: mug.id }}
                      className="font-display text-lg text-ink hover:text-accent-deep"
                    >
                      {mug.name}
                    </Link>
                    <p className="mt-0.5 text-sm text-muted">{mug.tagline}</p>
                  </div>
                  <p className="shrink-0 font-display text-lg text-accent-deep">
                    {formatPrice(mug.price)}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <div className="flex items-center gap-1 rounded-full border border-border bg-bg-warm p-0.5">
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-surface hover:text-ink"
                      onClick={() => setQty(mug.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      title="One of a kind — only one available"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-surface hover:text-ink"
                      onClick={() => setQty(mug.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(mug.id)}
                    className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="rounded-[var(--radius-lg)] border border-border bg-bg-warm p-5">
            <div className="space-y-3 text-sm sm:text-base">
              <div className="flex items-center justify-between">
                <span className="text-ink-soft">Subtotal</span>
                <span className="font-medium text-ink">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-ink-soft">{SHIPPING.label}</span>
                  <p className="mt-0.5 text-xs text-muted">{packLine}</p>
                  {boxes.length > 1 && (
                    <ul className="mt-1 space-y-0.5 text-xs text-muted">
                      {boxes.map((b, i) => {
                        const d = b.tier.dimensionsIn;
                        return (
                          <li key={i}>
                            Box {i + 1}: {b.mugs} mug
                            {b.mugs === 1 ? "" : "s"} · {d.length}×{d.width}×
                            {d.height} in · {formatPrice(b.rate)}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
                <span className="shrink-0 font-medium text-ink">
                  {formatPrice(shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-soft">
                  {SALES_TAX.label}
                  <span className="ml-1 text-xs text-muted">
                    · {SALES_TAX.percentLabel}
                  </span>
                </span>
                <span className="font-medium text-ink">{formatPrice(tax)}</span>
              </div>
              <div className="border-t border-border pt-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-ink">Total</span>
                  <span className="font-display text-2xl text-ink">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              {SHIPPING.note} {SALES_TAX.note} You will pay on Stripe’s secure
              checkout. US shipping only.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="flex-1"
                onClick={checkout}
                disabled={busy}
              >
                {busy ? "Sending you to checkout…" : "Checkout"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="sm:w-auto"
                onClick={() => clear()}
                disabled={busy}
              >
                Clear cart
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
