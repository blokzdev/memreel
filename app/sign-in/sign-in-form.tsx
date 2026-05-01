"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { firebaseConfigured } from "@/lib/env";
import { signInWithGoogle } from "@/lib/firebase/client";

export function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const configured = firebaseConfigured();

  async function handleGoogle() {
    setError(null);
    setLoading(true);
    try {
      await signInWithGoogle();
      router.push("/app");
    } catch (e) {
      const message = e instanceof Error ? e.message : "Something went wrong";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Button
        variant="primary"
        size="lg"
        onClick={handleGoogle}
        disabled={loading || !configured}
        className="w-full"
        aria-label="Continue with Google"
      >
        <GoogleMark />
        {loading ? "Signing in…" : "Continue with Google"}
      </Button>

      {!configured ? (
        <p
          role="status"
          className="rounded-md border border-[var(--color-ink)]/15 bg-white p-3 text-left text-xs text-[var(--color-stone)]"
        >
          Firebase isn't configured in this environment yet. Set the{" "}
          <code className="font-mono text-[11px]">NEXT_PUBLIC_FIREBASE_*</code>{" "}
          variables in <code className="font-mono text-[11px]">.env.local</code> (or
          your Vercel project) — see{" "}
          <a
            href="https://github.com/blokzdev/memreel/blob/main/docs/BLUEPRINT.md#13-environment-variables"
            className="underline underline-offset-2"
          >
            BLUEPRINT.md
          </a>
          .
        </p>
      ) : null}

      {error ? (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <p className="mt-3 text-xs text-[var(--color-stone)]">
        Email link and Apple sign-in arrive in the next phase.
      </p>
    </div>
  );
}

function GoogleMark() {
  // Minimal wordmark-safe Google "G". Stays subtle on our gold-on-indigo button.
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
      <path
        fill="#FFC107"
        d="M17.64 9.2a10.4 10.4 0 0 0-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.71v2.26h2.92A8.78 8.78 0 0 0 17.64 9.2Z"
      />
      <path
        fill="#FF3D00"
        d="M9 18a8.6 8.6 0 0 0 5.96-2.18l-2.92-2.26a5.4 5.4 0 0 1-8.04-2.83H.92v2.33A9 9 0 0 0 9 18Z"
      />
      <path
        fill="#4CAF50"
        d="M3.99 10.73a5.41 5.41 0 0 1 0-3.46V4.94H.92a9 9 0 0 0 0 8.12l3.07-2.33Z"
      />
      <path
        fill="#1976D2"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.34l2.58-2.58A8.6 8.6 0 0 0 9 0 9 9 0 0 0 .92 4.94L4 7.27A5.4 5.4 0 0 1 9 3.58Z"
      />
    </svg>
  );
}
