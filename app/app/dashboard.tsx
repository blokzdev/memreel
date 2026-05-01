"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Wordmark } from "@/components/brand/wordmark";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/use-auth";
import { signOut } from "@/lib/firebase/client";

const STARTERS = [
  {
    href: "/tribute" as const,
    title: "Begin a tribute",
    body: "For someone who has passed.",
  },
  {
    href: "/legacy" as const,
    title: "Start a legacy archive",
    body: "Preserve a life now.",
  },
  {
    href: "/pet" as const,
    title: "Honor a pet",
    body: "Family, alive or passed.",
  },
];

export function Dashboard() {
  const auth = useAuth();
  const router = useRouter();

  // Bounce unauthenticated users back to sign-in once we know the state.
  useEffect(() => {
    if (auth.status === "signed-out") {
      router.replace("/sign-in");
    }
  }, [auth.status, router]);

  if (auth.status === "loading" || auth.status === "signed-out") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-[var(--color-stone)]">One moment…</p>
      </div>
    );
  }

  if (auth.status === "unconfigured") {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
        <Wordmark />
        <p className="text-sm text-[var(--color-stone)]">
          Auth is not configured in this environment yet. The dashboard will
          come alive once Firebase environment variables are set.
        </p>
        <Link
          href="/"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          ← Back to home
        </Link>
      </div>
    );
  }

  const displayName = auth.user.displayName?.split(" ")[0] ?? "friend";

  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      <header className="border-b border-[var(--color-ink)]/10 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" aria-label="memreel — home">
            <Wordmark />
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-[var(--color-stone)] sm:inline">
              {auth.user.email}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={async () => {
                await signOut();
                router.replace("/");
              }}
            >
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pt-16 pb-24">
        <Eyebrow tone="stone">Your archive</Eyebrow>
        <h1 className="mt-3 font-display text-4xl text-[var(--color-ink)] md:text-5xl">
          Welcome, {displayName}.
        </h1>
        <p className="mt-3 max-w-xl text-base text-[var(--color-ink)]/70">
          The upload and reel flows arrive in the next milestone. For now, the
          three doorways live here. Choose where to begin.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {STARTERS.map((starter) => (
            <Link
              key={starter.href}
              href={starter.href}
              className="rounded-xl border border-[var(--color-ink)]/10 bg-white p-6 transition-shadow duration-200 hover:shadow-[var(--shadow-soft)]"
            >
              <h2 className="font-display text-lg text-[var(--color-ink)]">
                {starter.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink)]/70">
                {starter.body}
              </p>
            </Link>
          ))}
        </div>

        <p className="mt-16 text-xs italic text-[var(--color-stone)]">
          Your originals are sacred. We never delete them.
        </p>
      </main>
    </div>
  );
}
