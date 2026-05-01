import type { Metadata } from "next";
import { LegalShell } from "../_components/legal-shell";

export const metadata: Metadata = {
  title: "Consent",
  description:
    "memreel consent posture for memorial flows, AI restoration, and (later) voice cloning.",
};

export default function ConsentPage() {
  return (
    <LegalShell eyebrow="Legal" title="Consent" lastUpdated="May 1, 2026">
      <p>
        memreel handles likeness, voice, and memory of real people — many of
        whom have passed. We hold ourselves to a higher consent standard than
        most software, because we're operating on the most sensitive material a
        person can hand a service. v0 outline below; the full notarized-style
        consent flow lands with voice cloning in v2.
      </p>

      <h2>Memorial-flow attestation</h2>
      <ul>
        <li>You attest that you are authorized to upload content depicting the subject.</li>
        <li>You attest that the photos, videos, and audio are yours to share, or you have permission from those who hold the rights.</li>
        <li>You agree that takedown requests from a family member with standing will be honored within 48 hours.</li>
      </ul>

      <h2>AI restoration</h2>
      <p>
        Every restored image (CodeFormer, DDColor, Real-ESRGAN) is shown to you
        in a before/after pair. Restored versions become canonical only after
        your explicit approval. Originals are never overwritten.
      </p>

      <h2>Voice cloning (gated to v2)</h2>
      <p>
        memreel will not synthesize new speech in a person's cloned voice in v1.
        When this feature ships, it will require:
      </p>
      <ul>
        <li>For living subjects: their own recorded consent attestation.</li>
        <li>For deceased subjects: next-of-kin attestation, jurisdiction-specific disclosures, a 24-hour cooling-off period, audible disclosure on every cloned-voice output, and a full audit log.</li>
        <li>A 48-hour takedown SLA. No questions.</li>
      </ul>

      <h2>What we will never do</h2>
      <ul>
        <li>Generate a new image or video <em>of</em> a deceased person.</li>
        <li>Animate their face on still photos.</li>
        <li>Have an agent speak <em>as</em> them in v1; the memory agent speaks <em>about</em> them, with citations to source memories.</li>
      </ul>

      <p>
        Questions or concerns:{" "}
        <a href="mailto:hello@memreel.ai">hello@memreel.ai</a>.
      </p>
    </LegalShell>
  );
}
