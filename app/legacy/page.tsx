import type { Metadata } from "next";
import { Header } from "@/components/marketing/header";
import { ModePage } from "@/components/marketing/mode-page";

export const metadata: Metadata = {
  title: "Living Legacy",
  description:
    "Preserve a parent, grandparent, partner, or yourself — voice, stories, photos — in a form your family will actually open in thirty years.",
};

export default function LegacyPage() {
  return (
    <>
      <Header />
      <ModePage
        content={{
          eyebrow: "While they're still here",
          title: "Living Legacy.",
          italicWord: "Preserve a life now.",
          intro:
            "While they're still here. While you still can. We collect their stories week by week — in their own voice — and weave them into a record your family will actually open thirty years from now. Same archive. Same care. No urgency.",
          bringList: [
            "A parent, grandparent, partner — or yourself",
            "Photos, voice memos, videos as you find them",
            "Time. There's no rush. Add a memory a week.",
            "Optional: weekly story prompts answered by voice",
          ],
          weReviewList: [
            "Your archive, your pace. Cancel any time.",
            "Their voice stays theirs — voice cloning is gated, opt-in only",
            "Multi-seat available so the whole family can contribute",
            "Full export at any time, in case you ever want to leave",
          ],
          signInCta: "Start a legacy archive",
          surface: "living",
        }}
      />
    </>
  );
}
