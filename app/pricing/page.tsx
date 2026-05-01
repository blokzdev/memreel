import type { Metadata } from "next";
import { Footer } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";
import { PricingTeaser } from "@/components/marketing/pricing-teaser";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "memreel pricing — Tribute $49 · Living Legacy starter $29 · Pet Tribute $29 · Lifetime Memorial $299. Subscriptions launch with v1.5.",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
        <PricingTeaser />
        <section className="mx-auto max-w-3xl px-6 pb-24 text-sm text-[var(--color-ink)]/70">
          <p className="italic">
            Funeral homes charge $2,000–$10,000 for a tribute video. memreel does it
            for $49, with AI-restored photos and an archive that lasts.
          </p>
          <p className="mt-4">
            Refunds are generous, never grudging. 14 days, no questions, processed in
            your customer portal. Subscriptions cancel any time.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
