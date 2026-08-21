import Stripe from "stripe";

/** Slow Phase Clay live Stripe account — checkout may only run here. */
export const SLOW_PHASE_STRIPE_ACCOUNT = "acct_1U6a1uIWpxiQ3SKC";

const BLOCKED_KEY_HINTS = [
  "informed",
  "masculinity",
  "pubertybox",
  "puberty_box",
  "puberty-box",
];

export function stripeProductId(mugId: string): string {
  return `mug_${mugId}`;
}

function envNameLooksBlocked(name: string): boolean {
  const n = name.toLowerCase();
  return BLOCKED_KEY_HINTS.some((hint) => n.includes(hint));
}

function accountLooksBlocked(account: Stripe.Account): boolean {
  const hay = [
    account.business_profile?.name,
    account.business_profile?.url,
    account.settings?.dashboard?.display_name,
    account.email,
    account.id,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return BLOCKED_KEY_HINTS.some((hint) => hay.includes(hint));
}

/** Prefer the Slow Phase-specific secret so other shops' keys are never used. */
export function readSlowPhaseStripeSecret(): string | undefined {
  for (const name of Object.keys(process.env)) {
    if (envNameLooksBlocked(name)) continue;
  }
  const dedicated = process.env.SLOW_PHASE_STRIPE_SECRET_KEY?.trim();
  if (dedicated) return dedicated;
  // Generic name is allowed only if it later verifies as acct_1U6a1uIWpxiQ3SKC.
  const generic = process.env.STRIPE_SECRET_KEY?.trim();
  return generic || undefined;
}

export function stripeSecretConfigured(): boolean {
  return Boolean(readSlowPhaseStripeSecret());
}

let cached: { fingerprint: string; client: Stripe } | undefined;

export function getStripe(): Stripe {
  const secret = readSlowPhaseStripeSecret();
  if (!secret) {
    throw new Error("Slow Phase Clay Stripe secret is not set");
  }
  const fingerprint = secret.slice(-8);
  if (!cached || cached.fingerprint !== fingerprint) {
    cached = { fingerprint, client: new Stripe(secret) };
  }
  return cached.client;
}

export async function assertSlowPhaseAccount(stripe: Stripe): Promise<void> {
  const account = await stripe.accounts.retrieve(null);
  if (accountLooksBlocked(account)) {
    cached = undefined;
    throw new Error("Stripe key is not the Slow Phase Clay account");
  }
  if (account.id !== SLOW_PHASE_STRIPE_ACCOUNT) {
    cached = undefined;
    throw new Error("Stripe key is not the Slow Phase Clay account");
  }
}

export function publicOrigin(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedHost) {
    const host = forwardedHost.split(",")[0]!.trim();
    const proto = (forwardedProto ?? "https").split(",")[0]!.trim();
    return `${proto}://${host}`;
  }
  return new URL(request.url).origin;
}
