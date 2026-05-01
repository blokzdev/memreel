import type { Metadata } from "next";
import { LegalShell } from "../_components/legal-shell";

export const metadata: Metadata = {
  title: "Privacy",
  description: "memreel privacy posture — what we keep, what we never do.",
};

export default function PrivacyPage() {
  return (
    <LegalShell eyebrow="Legal" title="Privacy" lastUpdated="May 1, 2026">
      <p>
        This is the v0 outline of memreel's privacy posture. The full policy
        ships in Phase 1.2 alongside the cookie-consent banner. Until then, the
        commitments below are binding for every user who creates an account.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Account data: email, display name, profile photo via Google sign-in.</li>
        <li>What you upload: photos, videos, voice notes, written notes.</li>
        <li>Reels we generate from what you upload.</li>
        <li>Operational logs (no PII), error reports, payment metadata via Stripe.</li>
      </ul>

      <h2>What we never do</h2>
      <ul>
        <li>Train AI models on your memories — ever.</li>
        <li>Sell, share, or rent your data to third parties.</li>
        <li>Auto-delete originals — they are kept until you ask us to delete them.</li>
        <li>Run analytics or session-replay on memorial flows.</li>
      </ul>

      <h2>Your rights</h2>
      <ul>
        <li>
          <strong>Export:</strong> a signed ZIP of everything you've uploaded plus
          your reels, generated on request.
        </li>
        <li>
          <strong>Delete:</strong> 30-day soft-delete with full recovery, then
          permanent purge. Audit metadata (no PII) retained for compliance.
        </li>
        <li>
          <strong>Takedown:</strong> a family member with standing can request
          removal. We respond within 48 hours.
        </li>
      </ul>

      <p>
        Questions: <a href="mailto:hello@memreel.ai">hello@memreel.ai</a>.
      </p>
    </LegalShell>
  );
}
