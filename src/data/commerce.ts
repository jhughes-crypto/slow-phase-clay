/**
 * Shop commerce defaults for Slow Phase Clay (Fort Collins, CO).
 * Shipping: pack as few boxes as possible using the tiers below.
 * Tax rate is an estimate until Stripe Tax + address refine it.
 */

export type BoxTier = {
  /** Max mugs this box can hold */
  maxMugs: number;
  /** Flat rate USD for this whole box */
  rate: number;
  weightLb: number;
  dimensionsIn: { length: number; width: number; height: number };
  label: string;
};

/**
 * Pack tiers — one mug still uses the small cube; more mugs step up to larger boxes.
 * Rates are flat U.S. (postage + packing materials). Adjust anytime.
 */
export const BOX_TIERS: readonly BoxTier[] = [
  {
    maxMugs: 1,
    rate: 12,
    weightLb: 2.5,
    dimensionsIn: { length: 8, width: 8, height: 8 },
    label: "Small (1 mug)",
  },
  {
    maxMugs: 2,
    rate: 16,
    weightLb: 4.5,
    dimensionsIn: { length: 12, width: 10, height: 8 },
    label: "Medium (up to 2)",
  },
  {
    maxMugs: 3,
    rate: 20,
    weightLb: 6.5,
    dimensionsIn: { length: 14, width: 12, height: 10 },
    label: "Large (up to 3)",
  },
  {
    maxMugs: 4,
    rate: 24,
    weightLb: 8.5,
    dimensionsIn: { length: 16, width: 12, height: 12 },
    label: "X-Large (up to 4)",
  },
] as const;

const largestTier = () => BOX_TIERS[BOX_TIERS.length - 1];

/** Smallest tier that can hold `mugs` (or largest if over max). */
export function tierForMugCount(mugs: number): BoxTier {
  if (mugs <= 0) return BOX_TIERS[0];
  const fit = BOX_TIERS.find((t) => mugs <= t.maxMugs);
  return fit ?? largestTier();
}

export type PackedBox = {
  mugs: number;
  tier: BoxTier;
  rate: number;
};

/**
 * Pack mugs into as few boxes as possible, filling the largest useful tier first.
 * Example: 5 mugs → one 4-mug XL + one 1-mug small.
 */
export function packMugs(mugCount: number): PackedBox[] {
  if (mugCount <= 0) return [];
  const boxes: PackedBox[] = [];
  let remaining = mugCount;
  const maxPer = largestTier().maxMugs;

  while (remaining > 0) {
    const take = Math.min(remaining, maxPer);
    const tier = tierForMugCount(take);
    // If tier is larger capacity than take, still use that tier's rate/size
    boxes.push({ mugs: take, tier, rate: tier.rate });
    remaining -= take;
  }
  return boxes;
}

export function shippingOn(mugCount: number): number {
  return packMugs(mugCount).reduce((sum, b) => sum + b.rate, 0);
}

export function shippingSummary(mugCount: number): string {
  const boxes = packMugs(mugCount);
  if (boxes.length === 0) return "";
  if (boxes.length === 1) {
    const b = boxes[0];
    const d = b.tier.dimensionsIn;
    return `${b.tier.label} · ${d.length}×${d.width}×${d.height} in · ${b.tier.weightLb} lb`;
  }
  return boxes
    .map((b) => `${b.mugs} mug${b.mugs === 1 ? "" : "s"} in ${b.tier.label}`)
    .join(" + ");
}

export const SHIPPING = {
  label: "Shipping",
  note: "Mugs ship in sturdy boxes (1–4 per box). We use the smallest number of boxes that fit your order. Flat U.S. rates.",
} as const;

export const SALES_TAX = {
  rate: 0.074,
  label: "Sales tax (est.)",
  percentLabel: "7.4%",
  includeShipping: true,
  note: "Estimated Colorado sales tax (includes shipping). Final amount is calculated from the shipping address at checkout.",
} as const;

export function taxOn(subtotal: number, shipping = 0): number {
  const base = SALES_TAX.includeShipping ? subtotal + shipping : subtotal;
  return Math.round(base * SALES_TAX.rate * 100) / 100;
}

export function orderTotal(subtotal: number, mugCount: number): {
  boxes: PackedBox[];
  shipping: number;
  tax: number;
  total: number;
} {
  const boxes = packMugs(mugCount);
  const shipping = boxes.reduce((sum, b) => sum + b.rate, 0);
  const tax = taxOn(subtotal, shipping);
  const total = Math.round((subtotal + shipping + tax) * 100) / 100;
  return { boxes, shipping, tax, total };
}
