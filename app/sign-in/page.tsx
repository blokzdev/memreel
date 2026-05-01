import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { SignInForm } from "./sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to memreel — the AI memory company.",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" aria-label="memreel — home">
          <Wordmark />
        </Link>
        <Link
          href="/"
          className="text-sm text-[var(--color-stone)] transition-colors hover:text-[var(--color-ink)]"
        >
          ← Back
        </Link>
      </header>

      <main className="mx-auto flex max-w-md flex-col items-center px-6 pt-12 pb-24 text-center">
        <h1 className="font-display text-4xl text-[var(--color-ink)]">
          Welcome back.
        </h1>
        <p className="mt-3 text-sm text-[var(--color-ink)]/70">
          Sign in to your archive. We'll never share, sell, or train on what you keep here.
        </p>

        <div className="mt-10 w-full">
          <SignInForm />
        </div>

        <p className="mt-10 text-xs text-[var(--color-stone)]">
          By continuing you agree to our{" "}
          <Link href="/legal/terms" className="underline underline-offset-4">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/legal/privacy" className="underline underline-offset-4">
            Privacy
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
