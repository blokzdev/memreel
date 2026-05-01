# memreel

> _The lives we keep._

The AI memory company — AI-restored archive ingest, reverent tribute reel generation, and a private memory agent for the people we love.

**Three moments. Two axes. One archive.**

- **Tribute** — for someone who has passed
- **Living Legacy** — preserve a parent, grandparent, partner, or yourself, now
- **Pet** — for pets, alive or passed, with the same reverence

Internally: `subject_kind ∈ {person, pet}` × `state ∈ {living, memoriam}`.

---

## Status

`v1 in build` · branch `claude/memreel-v1-architect-YyOoA` · last updated 2026-05-01

| Phase | Goal | State |
|---|---|---|
| **1.1 — Foundation** | Brand · Auth · Landing · `memreel.ai` live | in progress |
| **1.2 — Legal + consent + observability** | Privacy / Terms / Cookie banner / Sentry / PostHog (consent-gated) | next |
| **M1–M4 → v1.0** | Tribute upload → restore → render → Stripe → delivery (T+14, soft launch) | upcoming |
| **M5–M6 → v1.5** | Living Legacy + Pet · Subscriptions · Memory agent (T+30–45) | upcoming |
| **M7 → v2** | Voice clone (staged) · Funeral-home B2B portal (T+60–90) | upcoming |

See [`docs/ROADMAP.md`](docs/ROADMAP.md) for milestone exit criteria.

---

## Documentation (source of truth)

- [`docs/PRD.md`](docs/PRD.md) — vision · personas · features · pricing · metrics · OOS · product risks
- [`docs/BLUEPRINT.md`](docs/BLUEPRINT.md) — architecture · data model · security · pipeline · env vars · engineering risks
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — milestones · decision log · risk register · OOS log
- [`docs/SETUP.md`](docs/SETUP.md) — local dev · Firebase project · Vercel + `memreel.ai` domain

> These docs are the single source of truth for the build. Decisions land here, not in chat scrollback.

---

## Stack (locked)

Next.js 15 (App Router) · TypeScript strict · Tailwind v4 · shadcn/ui · Vercel
Firebase Auth (Google · Apple v1.2 · Email link v1.2) · Firestore + native vector · Firebase Storage
Genkit · Gemini 2.5/3.x Pro · Gemini TTS · ElevenLabs (v2, gated) · Replicate (CodeFormer + DDColor + Real-ESRGAN)
Remotion v4 on Cloud Run · Cloud Tasks
Stripe Checkout + Customer Portal + Webhooks · Resend · Sentry · PostHog (consent-gated)

---

## Brand

Warm-cinematic + reverent. _Pixar's Coco × NYT obituary writing × Apple Christmas ads._

- Deep indigo `#1A1B3A` · Warm gold `#C9A961` · Cream `#F5F0E8` · Ink `#0E0E14`
- Fraunces (display) · Inter (body)
- Reverent before clever. Restraint before novelty. Human review on every memorial-flow surface.

---

## Local development

```bash
pnpm install
cp .env.example .env.local      # fill in Firebase + (later) Stripe / Gemini / etc.
pnpm dev                         # http://localhost:3000
```

Marketing surface renders without env vars — auth degrades gracefully until Firebase is wired. Full step-by-step in [`docs/SETUP.md`](docs/SETUP.md).

---

## License & posture

Private during v1 build. No training on user data, ever. Originals are sacred — we never delete them.

For takedowns, consent questions, or any memorial-flow concern: `hello@memreel.ai`.
