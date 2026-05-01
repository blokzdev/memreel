import Link from "next/link";
import { Eyebrow } from "@/components/brand/eyebrow";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft radial wash — restraint, not flourish */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201, 169, 97, 0.10), transparent 70%), radial-gradient(ellipse 70% 50% at 80% 100%, rgba(26, 27, 58, 0.05), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-5xl px-6 pt-16 pb-24 text-center md:pt-28 md:pb-32">
        <Eyebrow tone="gold">The AI memory company</Eyebrow>

        <h1 className="mt-6 font-display text-5xl leading-[1.05] text-[var(--color-ink)] md:text-7xl">
          The lives <span className="italic text-[var(--color-indigo-deep)]">we keep.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--color-ink)]/75 md:text-xl">
          We restore the photos and audio time has damaged, weave them into reverent
          reels worth keeping forever, and stand watch over the archive — so the
          memory survives the people, the platforms, and the decades.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/tribute"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Begin a tribute
          </Link>
          <Link
            href="/legacy"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Preserve a life now
          </Link>
        </div>

        <p className="mt-6 text-sm italic text-[var(--color-stone)]">
          Your originals are sacred. We never delete them.
        </p>
      </div>
    </section>
  );
}
