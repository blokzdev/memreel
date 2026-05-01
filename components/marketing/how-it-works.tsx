import { Eyebrow } from "@/components/brand/eyebrow";

const STEPS = [
  {
    n: "01",
    title: "Bring what you have.",
    body:
      "Photos, voice notes, voicemails, a few short videos. Damaged, faded, scratched — it's all welcome. Originals are kept untouched.",
  },
  {
    n: "02",
    title: "We restore, you approve.",
    body:
      "AI restoration brings color back, sharpens detail, recovers faces — but nothing changes hands without your before/after sign-off. Your call, every frame.",
  },
  {
    n: "03",
    title: "A reel worth keeping.",
    body:
      "A reverent 60–120-second reel, paced and narrated with care. And the archive stays — yours, exportable, never deleted.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-[var(--color-bg-elevated)] py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14 text-center">
          <Eyebrow tone="stone">How it works</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-[var(--color-ink)] md:text-4xl">
            Three steps. Human review on every one.
          </h2>
        </div>
        <ol className="grid gap-10 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.n} className="flex flex-col">
              <span className="font-display text-5xl text-[var(--color-gold-warm)]">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-xl text-[var(--color-ink)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]/70">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
