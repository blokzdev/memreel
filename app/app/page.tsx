import type { Metadata } from "next";
import { Dashboard } from "./dashboard";

export const metadata: Metadata = {
  title: "Your archive",
  description: "Your memreel archive.",
  robots: { index: false, follow: false },
};

export default function AppPage() {
  return <Dashboard />;
}
