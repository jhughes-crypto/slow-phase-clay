import { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { Mug } from "@/data/mugs";
import { formatPrice } from "@/data/mugs";
import { SITE_NAME } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function MugCard({ mug }: { mug: Mug }) {
  const [side, setSide] = useState(0);
  const [hovering, setHovering] = useState(false);
  const multi = mug.images.length > 1;

  // Hover peeks at the next view; click locks a cycle through all sides
  const displayIndex = multi
    ? hovering
      ? (side + 1) % mug.images.length
      : side
    : 0;
  const image = mug.images[displayIndex] ?? mug.images[0];

  function cycleSide(e: React.MouseEvent) {
    if (!multi) return;
    e.preventDefault();
    e.stopPropagation();
    setSide((s) => (s + 1) % mug.images.length);
    setHovering(false);
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-soft transition-shadow duration-200 hover:shadow-lift">
      <div
        className={cn(
          "relative aspect-[4/5] overflow-hidden bg-bg-warm",
          multi && "cursor-pointer",
        )}
        onMouseEnter={() => multi && setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onClick={cycleSide}
        onKeyDown={(e) => {
          if (!multi) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSide((s) => (s + 1) % mug.images.length);
          }
        }}
        role={multi ? "button" : undefined}
        tabIndex={multi ? 0 : undefined}
        aria-label={
          multi
            ? `${mug.name}, view ${displayIndex + 1} of ${mug.images.length}. Hover or click to see other sides.`
            : undefined
        }
      >
        {/* Preload other sides so hover is instant */}
        {mug.images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={
              i === displayIndex
                ? `${mug.name} handmade pottery mug by ${SITE_NAME}, view ${i + 1} of ${mug.images.length}`
                : ""
            }
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out",
              i === displayIndex ? "opacity-100" : "opacity-0",
              i === 0 && "transition-transform duration-500 group-hover:scale-[1.02]",
            )}
            loading={i === 0 ? "lazy" : "eager"}
            width={480}
            height={600}
            draggable={false}
          />
        ))}

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink-soft backdrop-blur-sm">
          {mug.category}
        </span>

        {multi && (
          <span className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-ink/45 px-2 py-1.5 backdrop-blur-sm">
            {mug.images.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 w-1.5 rounded-full transition-colors",
                  i === displayIndex ? "bg-accent-fg" : "bg-surface/50",
                )}
                aria-hidden
              />
            ))}
          </span>
        )}

        {mug.inStock < 1 && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/40 text-sm font-medium text-surface">
            Sold out
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-lg leading-snug sm:text-xl">
              <Link
                to="/mug/$mugId"
                params={{ mugId: mug.id }}
                className="text-ink hover:text-accent-deep"
              >
                {mug.name}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-muted">{mug.tagline}</p>
          </div>
          <p className="shrink-0 font-display text-lg text-accent-deep">
            {formatPrice(mug.price)}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          {multi ? (
            <p className="text-xs text-muted">
              Hover or click photo for other side
              {mug.images.length > 2 ? "s" : ""}
            </p>
          ) : (
            <span />
          )}
          <Link
            to="/mug/$mugId"
            params={{ mugId: mug.id }}
            className="text-sm font-medium text-accent-deep underline-offset-4 hover:underline"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
