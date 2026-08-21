import { createFileRoute } from "@tanstack/react-router";
import { getMug } from "@/data/mugs";
import { shippingOn, shippingSummary } from "@/data/commerce";
import {
  assertSlowPhaseAccount,
  getStripe,
  publicOrigin,
  stripeProductId,
  stripeSecretConfigured,
} from "@/lib/stripe.server";

type CartLine = { mugId: string; quantity?: number };

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

async function parseLines(request: Request): Promise<CartLine[] | Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid checkout request", 400);
  }
  const items = (body as { items?: unknown })?.items;
  if (!Array.isArray(items) || items.length === 0) {
    return jsonError("Your cart is empty", 400);
  }
  const seen = new Set<string>();
  const lines: CartLine[] = [];
  for (const raw of items) {
    const rec = raw as { mugId?: unknown };
    const mugId = typeof rec?.mugId === "string" ? rec.mugId.trim() : "";
    if (!mugId || seen.has(mugId)) continue;
    if (!getMug(mugId)) {
      return jsonError("A mug in your cart is no longer on the shelf", 400);
    }
    seen.add(mugId);
    lines.push({ mugId, quantity: 1 });
  }
  if (lines.length === 0) {
    return jsonError("Your cart is empty", 400);
  }
  return lines;
}

export const Route = createFileRoute("/api/checkout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = await parseLines(request);
        if (parsed instanceof Response) return parsed;
        const lines = parsed;

        if (!stripeSecretConfigured()) {
          return jsonError("Checkout is not configured yet", 503);
        }

        try {
          const stripe = getStripe();
          await assertSlowPhaseAccount(stripe);

          const line_items: { price: string; quantity: 1 }[] = [];
          for (const line of lines) {
            const productId = stripeProductId(line.mugId);
            let product;
            try {
              product = await stripe.products.retrieve(productId);
            } catch {
              const mug = getMug(line.mugId);
              return jsonError(
                `${mug?.name ?? "This mug"} is not available for checkout yet`,
                400,
              );
            }
            if (!product.active) {
              const mug = getMug(line.mugId);
              return jsonError(
                `${mug?.name ?? "This mug"} is not available for checkout yet`,
                400,
              );
            }
            const defaultPrice =
              typeof product.default_price === "string"
                ? product.default_price
                : product.default_price?.id;
            if (!defaultPrice) {
              const mug = getMug(line.mugId);
              return jsonError(
                `${mug?.name ?? "This mug"} is missing a Stripe price`,
                400,
              );
            }
            line_items.push({ price: defaultPrice, quantity: 1 });
          }

          const mugCount = line_items.length;
          const shipping = shippingOn(mugCount);
          const origin = publicOrigin(request);

          const session = await stripe.checkout.sessions.create({
            mode: "payment",
            line_items,
            shipping_address_collection: {
              allowed_countries: ["US"],
            },
            shipping_options: [
              {
                shipping_rate_data: {
                  type: "fixed_amount",
                  fixed_amount: { amount: Math.round(shipping * 100), currency: "usd" },
                  display_name: `US shipping · ${shippingSummary(mugCount)}`,
                },
              },
            ],
            success_url: `${origin}/?paid=1`,
            cancel_url: `${origin}/cart`,
            metadata: {
              mugIds: lines.map((l) => l.mugId).join(","),
              account: "acct_1U6a1uIWpxiQ3SKC",
            },
          });

          if (!session.url) {
            return jsonError("Could not start checkout", 502);
          }
          return Response.json({ url: session.url });
        } catch (err) {
          const message = err instanceof Error ? err.message : "Checkout failed";
          if (
            message.includes("not set") ||
            message.includes("Slow Phase Clay account")
          ) {
            return jsonError("Checkout is not available", 503);
          }
          console.error("[checkout]", message);
          return jsonError("Could not start checkout", 502);
        }
      },
    },
  },
});
