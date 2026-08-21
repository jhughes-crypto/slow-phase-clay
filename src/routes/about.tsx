import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { mugs } from "@/data/mugs";
import {
  SITE_NAME,
  absoluteUrl,
  breadcrumbJsonLd,
  jsonLdScript,
  organizationJsonLd,
  socialMeta,
} from "@/lib/seo";

const ABOUT_DESCRIPTION =
  "Slow Phase Clay is a Fort Collins pottery practice making one-of-a-kind wheel-thrown mugs. Food-safe, freehand-carved, and made slowly — from ball of mud to morning cheer.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      ...socialMeta({
        title: `About · ${SITE_NAME}`,
        description: ABOUT_DESCRIPTION,
        path: "/about",
      }),
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/about") }],
    scripts: [
      jsonLdScript(organizationJsonLd()),
      jsonLdScript(
        breadcrumbJsonLd([
          { name: "Shop", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ),
    ],
  }),
  component: AboutPage,
});

const principles = [
  {
    title: "Food-safe, always",
    body: "A mug is done when the interior glaze fully covers the clay body — no shortcuts, no bare patches you sip from.",
  },
  {
    title: "Freehand, every time",
    body: "Themes return, but no two pieces are the same. Carving and painting are done by hand on each cup.",
  },
  {
    title: "Handles with care",
    body: "I put a little embellishment on every handle so it sits comfortably. Rims and handles are where touch matters most.",
  },
  {
    title: "Local clay, real schedule",
    body: "I work with local clay and fire at a community studio. A mug can take two weeks to six months — usually about a month when I’m in a making stretch.",
  },
] as const;

function AboutPage() {
  const gallery = mugs.slice(0, 6);

  return (
    <div>
      <section className="border-b border-border bg-bg-warm grain">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">
            Fort Collins, Colorado
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-ink text-balance sm:text-5xl">
            In process — and already whole
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            I’m a reproductive physiologist and (when possible) a potter. Slow
            Phase Clay is where those lives meet: patient work, a little science
            in the name, and mugs meant for real mornings.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <h2 className="font-display text-2xl text-ink sm:text-3xl">Why clay</h2>
        <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft sm:text-lg">
          <p>
            I love making something functional and beautiful. Throwing is a
            meditation; carving and painting are how I find my calm again. I
            never get tired of watching a ball of mud become a durable piece —
            or of the small joy of using a favorite mug: how it sits in your
            hands, how it feels when you take a sip, the compliments when you
            wander out of the house with one.
          </p>
          <p>
            <strong className="font-semibold text-ink">Slow Phase Clay</strong>{" "}
            names both the pace and the nerd. It takes me a while to finish a
            piece, and I enjoy the process. “Phase” is a membrane-biology word —
            a process and a state of being. That sums me up pretty well: I’m in
            process, and I’m also my fullest self.
          </p>
          <p>
            Fort Collins is sunny and beautiful. The kiln schedule lives at a
            community firing studio; the making happens between everything else
            life asks for.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">
            What leaves the studio
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
            Mostly mugs. People know where they go in the cabinet. Bowls ask for
            a different approach — concave instead of convex — and I’m still
            drawn to the outer surface I can carve and paint. Vases are on the
            horizon when I want more canvas.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {gallery.map((m, i) => (
              <Link
                key={m.id}
                to="/mug/$mugId"
                params={{ mugId: m.id }}
                className="group overflow-hidden rounded-[var(--radius-lg)] border border-border bg-bg-warm shadow-soft transition-shadow hover:shadow-lift"
              >
                <img
                  src={m.images[0]}
                  alt={`${m.name} handmade pottery mug from ${SITE_NAME}`}
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  width={480}
                  height={480}
                  loading={i < 2 ? "eager" : "lazy"}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <h2 className="font-display text-2xl text-ink sm:text-3xl">
          What photos can’t show
        </h2>
        <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft sm:text-lg">
          <p>
            How a mug feels in your hands. That held me back from selling online
            for a long time — my pieces are always a little imperfect, and I
            care about that contact. They’re light for their size. I spend extra
            time on rims and handles, because those two points are where touch
            is the most important sensation.
          </p>
          <p>
            What I hope for when a piece leaves: that you enjoy it. That you
            look forward to getting it out of the dishwasher and starting the
            morning with a little art in your hands. These mugs are for people
            who want a bit of cheer with coffee — and they make great gifts.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-bg-warm">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">
            How a piece gets made
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            From ball of mud to durable cup — thrown, carved freehand, painted,
            glazed, and fired when the studio schedule allows.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {principles.map((item) => (
              <li
                key={item.title}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 shadow-soft sm:p-6"
              >
                <h3 className="font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-4 py-14 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-16">
          <div>
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              Happy and warm in the hand
            </h2>
            <p className="mt-2 max-w-md text-ink-soft">
              Browse the current firing — each mug is one of a kind, and when it
              sells, it leaves the shelf for good.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link to="/">Shop the collection</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
