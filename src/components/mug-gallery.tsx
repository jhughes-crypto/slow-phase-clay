import { useState } from "react";
import { SITE_NAME } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function MugGallery({
  name,
  images,
}: {
  name: string;
  images: string[];
}) {
  const [active, setActive] = useState(0);
  const [hoverPeek, setHoverPeek] = useState<number | null>(null);
  const multi = images.length > 1;
  const shown = hoverPeek ?? active;

  function cycle() {
    if (!multi) return;
    setActive((a) => (a + 1) % images.length);
    setHoverPeek(null);
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          "relative overflow-hidden rounded-[var(--radius-xl)] border border-border bg-bg-warm shadow-soft",
          multi && "cursor-pointer",
        )}
        onClick={cycle}
        onMouseEnter={() => {
          if (multi) setHoverPeek((active + 1) % images.length);
        }}
        onMouseLeave={() => setHoverPeek(null)}
        onKeyDown={(e) => {
          if (!multi) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            cycle();
          }
        }}
        role={multi ? "button" : undefined}
        tabIndex={multi ? 0 : undefined}
        aria-label={
          multi
            ? `${name}, view ${shown + 1} of ${images.length}. Hover or click to change side.`
            : `${name}`
        }
      >
        <div className="relative aspect-square sm:aspect-[4/5]">
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={
                i === shown
                  ? `${name} handmade pottery mug by ${SITE_NAME}, view ${i + 1} of ${images.length}`
                  : ""
              }
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out",
                i === shown ? "opacity-100" : "opacity-0",
              )}
              width={800}
              height={1000}
              draggable={false}
            />
          ))}
        </div>

        {multi && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink/45 px-3 py-1.5 text-[11px] font-medium text-surface backdrop-blur-sm">
            <span className="flex gap-1.5">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors",
                    i === shown ? "bg-accent" : "bg-surface/45",
                  )}
                />
              ))}
            </span>
            <span className="opacity-90">
              {shown + 1}/{images.length} · click or hover
            </span>
          </div>
        )}
      </div>

      {multi && (
        <div
          className={cn(
            "grid gap-3",
            images.length >= 3 ? "grid-cols-3" : "grid-cols-2",
          )}
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setActive(i);
                setHoverPeek(null);
              }}
              onMouseEnter={() => setHoverPeek(i)}
              onMouseLeave={() => setHoverPeek(null)}
              className={cn(
                "overflow-hidden rounded-[var(--radius-md)] border-2 transition-colors",
                shown === i
                  ? "border-accent"
                  : "border-transparent opacity-80 hover:opacity-100",
              )}
              aria-label={`Show ${name} view ${i + 1}`}
              aria-pressed={active === i}
            >
              <img
                src={src}
                alt=""
                className="aspect-square w-full object-cover"
                width={200}
                height={200}
                loading="lazy"
                draggable={false}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
