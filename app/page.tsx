import { Footer } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { ModeCards } from "@/components/marketing/mode-cards";
import { PricingTeaser } from "@/components/marketing/pricing-teaser";
import { TrustStrip } from "@/components/marketing/trust-strip";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ModeCards />
        <HowItWorks />
        <TrustStrip />
        <PricingTeaser />
      </main>
      <Footer />
    </>
  );
}
