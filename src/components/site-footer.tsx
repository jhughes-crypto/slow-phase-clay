import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-bg-warm">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl text-ink">Slow Phase Clay</p>
          <p className="mt-2 max-w-xs text-sm text-muted">
            Small-batch, wheel-thrown mugs. Each piece is one of a kind — painted,
            carved, and fired by hand.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            <li>
              <Link to="/" className="hover:text-accent-deep">
                Shop collection
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-accent-deep">
                About the studio
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-accent-deep">
                Your cart
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Care</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Dishwasher safe on the top rack. Microwave safe. Avoid thermal shock
            — warm the cup before very hot pours.
          </p>
        </div>
      </div>
      <div className="border-t border-border/70 py-4 text-center text-xs text-muted">
        Slow Phase Clay · Handmade · One of a kind
      </div>
    </footer>
  );
}
