import Link from "next/link";
import { Eyebrow } from "@/components/brand/eyebrow";

interface ModeCardSpec {
  href: "/tribute" | "/legacy" | "/pet";
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  tone: "memorial" | "living" | "pet";
  weighted?: boolean; // Tribute is the wedge — weighted on the landing
}

const MODES: ModeCardSpec[] = [
  {
    href: "/tribute",
    eyebrow: "For someone who has passed",
    title: "Tribute",
    body:
      "A reverent memorial reel for the service, the family, the people who couldn't be there. We restore the photos, weave the audio, and watch over the archive — forever.",
    cta: "Begin a tribute",
    tone: "memorial",
    weighted: true,
  },
  {
    href: "/legacy",
    eyebrow: "While they're still here",
    title: "Living Legacy",
    body:
      "Preserve a parent, grandparent, partner, or yourself — voice, stories, photos — in a form your family will actually open in thirty years.",
    cta: "Preserve a life",
    tone: "living",
  },
  {
    href: "/pet",
    eyebrow: "For pets, alive or passed",
    title: "Pet",
    body:
      "Pets are family. Treated with the same reverence — no kitsch, no condescension. A gentle reel and a kept archive.",
    cta: "Honor a pet",
    tone: "pet",
  },
];

export function ModeCards() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 text-center">
        <Eyebrow tone="stone">Three moments</Eyebrow>
        <h2 className="mt-3 font-display text-3xl text-[var(--color-ink)] md:text-4xl">
          One archive. Two axes. Three moments.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-ink)]/70">
          Same reverent pipeline. The tone, palette, and pacing meet you where you are.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {MODES.map((mode) => (
          <ModeCard
            key={mode.href}
            spec={mode}
            className={mode.weighted ? "md:col-span-12 lg:col-span-7" : "md:col-span-6 lg:col-span-5"}
          />
        ))}
      </div>
    </section>
  );
}

function ModeCard({
  spec,
  className,
}: {
  spec: ModeCardSpec;
  className?: string;
}) {
  // Tribute (weighted) renders on the indigo memorial surface; the others on cream.
  const surfaceClass =
    spec.tone === "memorial"
      ? "bg-[var(--color-indigo-deep)] text-[var(--color-cream)]"
      : spec.tone === "pet"
        ? "bg-[var(--color-cream-warm)] text-[var(--color-ink)] border border-[var(--color-ink)]/10"
        : "bg-white text-[var(--color-ink)] border border-[var(--color-ink)]/10";

  const eyebrowTone =
    spec.tone === "memorial" ? "gold" : spec.tone === "pet" ? "stone" : "stone";

  const ctaClass =
    spec.tone === "memorial"
      ? "text-[var(--color-gold-warm)] hover:text-[var(--color-gold-soft)]"
      : "text-[var(--color-indigo-deep)] hover:text-[var(--color-indigo-mid)]";

  const bodyTone =
    spec.tone === "memorial" ? "text-[var(--color-cream)]/80" : "text-[var(--color-ink)]/75";

  return (
    <Link
      href={spec.href}
      className={`group relative flex flex-col justify-between rounded-2xl p-8 shadow-[var(--shadow-soft)] transition-all duration-300 hover:shadow-[var(--shadow-elevated)] md:p-10 ${surfaceClass} ${className ?? ""}`}
    >
      <div>
        <Eyebrow tone={eyebrowTone}>{spec.eyebrow}</Eyebrow>
        <h3 className="mt-4 font-display text-3xl md:text-4xl">{spec.title}</h3>
        <p className={`mt-4 max-w-md text-base leading-relaxed ${bodyTone}`}>
          {spec.body}
        </p>
      </div>
      <span
        className={`mt-8 inline-flex items-center gap-2 text-sm font-medium transition-colors ${ctaClass}`}
        aria-hidden
      >
        {spec.cta}
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          <path
            d="M1 7h12M8 2l5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
