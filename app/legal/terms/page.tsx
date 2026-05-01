import type { Metadata } from "next";
import { LegalShell } from "../_components/legal-shell";

export const metadata: Metadata = {
  title: "Terms",
  description: "memreel terms of service — the agreements between us.",
};

export default function TermsPage() {
  return (
    <LegalShell eyebrow="Legal" title="Terms of Service" lastUpdated="May 1, 2026">
      <p>
        v0 outline. The full ToS ships in Phase 1.2 alongside the cookie-consent
        banner and Stripe paid surfaces. The commitments below are binding now.
      </p>

      <h2>Your content stays yours</h2>
      <p>
        You retain ownership of every photo, video, audio file, note, and reel
        you upload or that we generate from your uploads. We hold a limited
        license to process, restore, and render your content solely to deliver
        the memreel service to you.
      </p>

      <h2>Refunds</h2>
      <p>
        Generous, never grudging. 14-day no-questions refund on one-shot
        purchases, processed instantly in your customer portal.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>You attest you have the right to upload the content you upload.</li>
        <li>You will not use memreel to harass, defame, or impersonate.</li>
        <li>You will not request voice cloning of any person without their consent (or, for a deceased subject, hardened next-of-kin attestation per our consent flow).</li>
      </ul>

      <h2>Service availability</h2>
      <p>
        memreel is offered as-is during v1. We aim for high availability and
        will publish a status page from M4 onward, but no SLA is guaranteed
        until v2.
      </p>

      <p>
        Questions: <a href="mailto:hello@memreel.ai">hello@memreel.ai</a>.
      </p>
    </LegalShell>
  );
}
