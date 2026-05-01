import type { Metadata } from "next";
import { Footer } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";
import { Eyebrow } from "@/components/brand/eyebrow";

export const metadata: Metadata = {
  title: "About",
  description:
    "memreel is the AI memory company — built by a small team that has lived through the loss it serves.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-6 pt-16 pb-24 md:pt-24">
        <Eyebrow tone="stone">About</Eyebrow>
        <h1 className="mt-3 font-display text-4xl text-[var(--color-ink)] md:text-5xl">
          The lives we keep.
        </h1>
        <div className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-[var(--color-ink)]/80">
          <p>
            memreel exists because the people we love keep leaving, and the photos
            keep fading, and nothing on the internet was built to hold either with
            the care they deserve.
          </p>
          <p>
            We are not a video editor. We are not a chatbot. We are not a funeral
            vendor. We are the place where a life is <em>kept</em> — restored,
            woven, and watched over.
          </p>
          <p>
            Reverent before clever. Restraint before novelty. Human review on
            every memorial-flow surface. No training on your memories — ever.
          </p>
          <p className="mt-2 italic text-[var(--color-stone)]">
            For takedowns, consent questions, or any memorial-flow concern,
            write to{" "}
            <a
              href="mailto:hello@memreel.ai"
              className="underline underline-offset-4"
            >
              hello@memreel.ai
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
