import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { ModePage } from "@/components/marketing/mode-page";

export const metadata: Metadata = {
  title: "Pet",
  description:
    "Pets are family. memreel for pets — alive or passed — with the same reverence as our human modes. Warmer palette, gentler tone, no kitsch.",
};

export default function PetPage() {
  return (
    <div className="surface-pet min-h-screen">
      <Header />
      <ModePage
        content={{
          eyebrow: "For pets, alive or passed",
          title: "Pet.",
          italicWord: "Family, treated as such.",
          intro:
            "Pets are family. We treat them with the same reverence as our human modes — no kitsch, no condescension, no clip-art paw prints. A gentle reel and a kept archive, in a warmer key.",
          bringList: [
            "Photos and short videos — phone roll is fine",
            "A name, a few details, the moments you want kept",
            "Vet records or favorite-toy stories, optional",
          ],
          weReviewList: [
            "Same reverence as the human flow",
            "Before/after on every restored photo",
            "Pet Tribute is a one-shot. Pet Archive holds it forever.",
            "Full export, in case you ever want to leave",
          ],
          signInCta: "Honor a pet",
          surface: "pet",
        }}
      />
    </div>
  );
}
