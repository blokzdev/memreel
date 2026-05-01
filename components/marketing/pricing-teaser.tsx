import Link from "next/link";
import { Eyebrow } from "@/components/brand/eyebrow";

const TIERS = [
  {
    name: "Tribute",
    price: "$49",
    sub: "one-shot",
    body: "Memorial reel + forever archive.",
  },
  {
    name: "Living Legacy",
    price: "$29",
    sub: "starter",
    body: "Recorded stories + reel + archive.",
  },
  {
    name: "Pet Tribute",
    price: "$29",
    sub: "one-shot",
    body: "Same reverence, gentler tone.",
  },
  {
    name: "Lifetime Memorial",
    price: "$299",
    sub: "limited to 1,000",
    body: "One archive, kept forever.",
  },
];

export function PricingTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 text-center">
        <Eyebrow tone="stone">Pricing</Eyebrow>
        <h2 className="mt-3 font-display text-3xl text-[var(--color-ink)] md:text-4xl">
          Pricing that respects the moment.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-ink)]/70">
          Funeral homes charge thousands for a tribute video. We don't.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className="flex flex-col rounded-xl border border-[var(--color-ink)]/10 bg-white p-6"
          >
            <h3 className="font-display text-xl text-[var(--color-ink)]">{tier.name}</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-display text-3xl text-[var(--color-ink)]">
                {tier.price}
              </span>
              <span className="text-xs text-[var(--color-stone)]">{tier.sub}</span>
            </div>
            <p className="mt-3 text-sm text-[var(--color-ink)]/70">{tier.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-sm text-[var(--color-stone)]">
        Subscriptions for ongoing archives launch with{" "}
        <Link href="/legacy" className="underline underline-offset-4">
          Living Legacy
        </Link>{" "}
        and{" "}
        <Link href="/pet" className="underline underline-offset-4">
          Pet
        </Link>
        .
      </p>
    </section>
  );
}
