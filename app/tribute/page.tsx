import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { ModePage } from "@/components/marketing/mode-page";

export const metadata: Metadata = {
  title: "Tribute",
  description:
    "A reverent memorial reel for the service, the family, and the people who couldn't be there. AI-restored archive included, kept forever.",
};

export default function TributePage() {
  return (
    <div className="surface-memorial min-h-screen">
      <Header tone="dark" />
      <ModePage
        content={{
          eyebrow: "For someone who has passed",
          title: "Tribute.",
          italicWord: "The lives we keep.",
          intro:
            "A 60–120-second memorial reel for the service or for the family who couldn't be there. We restore the photos and audio time has damaged, weave them with care, and stand watch over the archive — yours, exportable, never deleted.",
          bringList: [
            "Photos — damaged, faded, scratched, all welcome",
            "Voice notes, voicemails, short videos",
            "A few details: who they were, what they loved",
            "Names of people in the photos, when you remember",
          ],
          weReviewList: [
            "Human review on every reel before you see it",
            "Before/after approval on every restoration",
            "No AI-generated likeness. No synthetic footage of them.",
            "30-day no-questions refund. Generous, not grudging.",
          ],
          signInCta: "Begin a tribute",
          surface: "memorial",
        }}
      />
    </div>
  );
}
