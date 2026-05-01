const PROMISES = [
  {
    title: "Originals are sacred.",
    body: "We never delete them. Multi-region backup. Full export, on demand.",
  },
  {
    title: "Human review on every memorial.",
    body: "No AI alone touches a tribute. Reverence is reviewed, not assumed.",
  },
  {
    title: "No training. No selling.",
    body: "Your memories are not training data. Stated in our terms, enforced by contract.",
  },
  {
    title: "No urgency tactics.",
    body: "No countdowns. No fake scarcity. The moment is heavy enough.",
  },
];

export function TrustStrip() {
  return (
    <section className="border-y border-[var(--color-ink)]/10 bg-[var(--color-cream)] py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((promise) => (
            <div key={promise.title}>
              <h3 className="font-display text-lg text-[var(--color-ink)]">
                {promise.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]/70">
                {promise.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
