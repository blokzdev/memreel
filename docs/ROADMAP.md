# memreel — Roadmap

> _When we ship what, and why._ Pair with `PRD.md` (what + why) and `BLUEPRINT.md` (how).

**Status:** v1 in build · last updated 2026-05-01

---

## Shape of the build

We split the original "14-day full surface" into a more honest sequence:

- **v1.0 (T+14)** — Tribute one-shot. The wedge SKU. Soft launch.
- **v1.5 (T+30–45)** — Living Legacy + Pet modes, subscriptions, memory agent (third-person, grounded).
- **v2 (T+60–90)** — Voice cloning (staged), funeral-home B2B portal.
- **v3 horizon** — mobile capture, multi-language, estate handoff, print companion.

T+0 = the day Phase 1.1 ships to memreel.ai.

---

## Milestones

### M0 — Foundation (Phase 1.1 + 1.2)
**Days 1–2**

**1.1 — Brand + auth + landing (this phase)**
- [ ] Next.js 15 + TS strict + Tailwind v4 + shadcn scaffolded
- [ ] Brand tokens (deep indigo `#1A1B3A`, warm gold `#C9A961`, cream `#F5F0E8`, ink `#0E0E14`)
- [ ] Fraunces (display) + Inter (body) via `next/font`
- [ ] Marketing landing `/` with three mode entry points (Tribute weighted)
- [ ] Mode skeletons `/tribute`, `/legacy`, `/pet`
- [ ] Firebase Auth (Google) + `/auth/sign-in`, `/auth/callback`
- [ ] `/app` placeholder dashboard
- [ ] Vercel project bound to `memreel.ai` + `www.memreel.ai`, HTTPS verified
- [ ] PRD / BLUEPRINT / ROADMAP / README committed
- **Exit:** memreel.ai live, brand-correct, sign-in works on Google, Lighthouse ≥ 95 perf / 100 a11y on `/`.

**1.2 — Legal + consent + observability**
- [ ] Privacy policy, Terms of Service, Memorial Consent doc, DPA stub
- [ ] Cookie banner with granular consent (necessary / analytics / none)
- [ ] PostHog + Sentry wired, **consent-gated** (no events fire until consent)
- [ ] `lib/env.ts` Zod-validated env loader
- [ ] Firestore + Storage rules deployed (deny-all default + per-uid scoping)
- [ ] Apple Sign-In + Email link added (deferred from 1.1)
- **Exit:** legal surface present, no analytics events fire pre-consent, security rules verified by deny-all test suite.

---

### M1 — Tribute upload + AI restoration
**Days 3–5**

- [ ] `/tribute/new` upload flow (photo, video, audio; drag-drop; multi-file; per-file metadata: who/when/where)
- [ ] Firebase Storage write to `/u/{uid}/s/{subjectId}/originals/`
- [ ] Cloud Tasks queue for restoration jobs
- [ ] Cloud Run `restore` worker → Replicate (CodeFormer + DDColor + Real-ESRGAN)
- [ ] **Before/after pair card UI** — owner approves or rejects each restoration
- [ ] Per-job cost cap + concurrency cap per user
- [ ] Idempotency keying on `(memoryId, modelChain hash)`
- [ ] Genkit `caption-photo` flow (Gemini multimodal) — caption + tags + extracted dates
- **Exit:** user can upload 30 photos, see all restored, approve/reject each, in ≤ 10 min p50.

---

### M2 — Reel composition + Remotion render
**Days 6–8**

- [ ] Genkit `plan-reel` flow → structured beat plan (intro, life-arc beats, closing) + narration script
- [ ] Genkit `narrate` flow → Gemini TTS over narration
- [ ] Remotion compositions `Tribute` + shared `KenBurnsImage`, `NarrationTrack`, `BeatTransition`
- [ ] Music-bed library (3 reverent tracks for Tribute, properly licensed)
- [ ] Cloud Run `render` worker → 720p watermarked preview + 1080p MP4 + MOV (gated)
- [ ] Render-callback endpoint → updates `reels/{reelId}.status`
- [ ] Reel preview UI on `/tribute/[id]` with regenerate (capped at 3 free regenerates)
- **Exit:** end-to-end demo: 30 photos in → 90s reel preview out in ≤ 20 min p95. Brand sign-off on output quality.

---

### M3 — Stripe + delivery
**Days 9–10**

- [ ] Stripe SKUs + price IDs (Tribute $49 only at v1.0)
- [ ] `app/api/stripe/checkout` → server creates session
- [ ] `app/api/stripe/webhook` → on `checkout.session.completed`, mark paid, mint signed URL, fire delivery email
- [ ] Resend `tribute_delivered` template + signed download link (30-day TTL, regenerable)
- [ ] Customer Portal linked from `/settings`
- [ ] Refund flow: instant in Customer Portal, no friction
- **Exit:** paid Tribute → email in inbox in ≤ 60s after payment, download works, refund works.

---

### M4 — Polish, abuse controls, soft launch
**Days 11–14**

- [ ] Founder review of every memorial-flow surface (copy, motion, edge cases)
- [ ] Abuse / safety: max upload size, file-type validation, virus scan via GCS, rate limit on render
- [ ] Cost dashboard (manual, weekly) + per-reel COGS alert at $5
- [ ] Status page stub
- [ ] Lighthouse + Playwright CI green
- [ ] Soft launch: announce to a hand-picked list of ~30 friends/family for first paid reels; collect feedback before broad launch
- **Exit:** 5 paid Tributes from soft launch group with no incidents. v1.0 is live.

---

### M5 — Living Legacy + Pet modes
**Days 15–21**

- [ ] `subject_kind` × `state` propagation through `subjects/`, palette / copy / music-bed swap
- [ ] `/legacy` and `/pet` upload + reel flows (reuse M1–M3 pipeline)
- [ ] Living Legacy: weekly story prompt scheduler + email-back voice answers
- [ ] Pet Tribute SKU at $29 (revised from $19)
- [ ] Pet Living free preview (30s watermarked) + paid full reel
- [ ] Brand QA on warmer pet palette
- **Exit:** all three modes shipped end-to-end; one paid customer in each.

---

### M6 — Subscriptions + Memory agent
**Days 22–35**

- [ ] Subscription SKUs in Stripe (Pet Archive, Memorial Archive, Family Archive)
- [ ] Lifetime Memorial $299 with public counter (cap 1,000)
- [ ] Per-subject billing for Memorial Archive
- [ ] Family Archive multi-seat (`inviteSeats/` + role enforcement)
- [ ] Firestore vector index on `memories.vector`
- [ ] Genkit `memory-agent` flow — **third-person, grounded, cited, with "I don't know" fallback**
- [ ] Agent UI on subject detail page; safety filters; full audit trail
- [ ] Account deletion + full export hardened
- **Exit:** 100 active subscriptions; agent passes 50-prompt grounding test (zero ungrounded answers).

---

### M7 — Voice cloning (staged)
**Days 36–45**

- [ ] **Stage 1 (living subjects only):** ElevenLabs integration; subject must record consent attestation in their own voice; cooling-off; audible disclosure on output.
- [ ] **Stage 2 (deceased, gated):** notarized-style next-of-kin attestation; jurisdiction gating (NY, IL, CA, TN, EU); 24h cooling-off; audible disclosure; takedown SLA ≤ 48h; full audit log per synthesis.
- [ ] Legal review of consent doc copy (external counsel) before stage 2 ships.
- **Exit:** Stage 1 live for 20 Living Legacy subjects with zero incidents. Stage 2 deferred until external legal review signs off.

---

## v2 horizon (T+60–90)

- Funeral-home B2B portal at $299/mo flat. Outreach: 30–60 days post-launch via direct email + small-batch demos.
- Mobile capture (PWA-first, native iOS later) for voice memo prompts on the go.
- Print companion (photo book from restored archive) — partner with Artifact Uprising or similar; we never run print fulfillment ourselves.

## v3 horizon

- Native iOS app
- Multi-language reels (Spanish → Portuguese → Hindi → Mandarin)
- Estate / executor handoff (designate stewards of the archive after the owner passes)
- Public memorial pages? — only with founder + counsel sign-off; default position is no.

---

## Decision log

| Date | Decision | Rationale | Reversible? |
|---|---|---|---|
| 2026-05-01 | **Split v1.0 (Tribute-only) vs v1.5 (modes + subs + agent)** | Original 14-day full-surface is a fragility risk on the most reverent moment. Tribute is the wedge SKU. | Yes — can compress later if pace allows |
| 2026-05-01 | **Voice cloning deferred to M7 / v2** | Right-of-publicity laws + brand-ending hallucination risk on memorial flows | No — gating only relaxes, never tightens |
| 2026-05-01 | **Memory agent ships third-person, grounded, cited only** | First-person impersonation + memory hallucination ends the brand | No (in v1) — first-person never in v1, maybe v3+ with attorney review |
| 2026-05-01 | **Pet Tribute raised $19 → $29** | $19 below COGS once restoration runs | Yes — can A/B at v2 |
| 2026-05-01 | **Tribute weighted on landing (not equal third)** | Highest urgency + WTP + earned-media | Yes |
| 2026-05-01 | **Apple Sign-In deferred to 1.2** | Apple Developer Program prerequisite; not blocking landing launch | Yes |
| 2026-05-01 | **Email link sign-in deferred to 1.2** | Google covers >85% of expected v1 sign-ins | Yes |
| 2026-05-01 | **Stripe SKUs created in Dashboard, not API** | Price edits without deploy | Reversible |
| 2026-05-01 | **No abandoned-cart automation on memorial flows** | Brand value: no urgency tactics on grief | Hard no, ever |
| 2026-05-01 | **Generous refund policy + instant in Portal** | Brand value, not a cost line; fewer chargebacks | Hard no on tightening |
| 2026-05-01 | **Firestore vector index in v1; Pinecone escape hatch designed in `lib/vector` interface** | Move fast, keep optionality | Yes |
| 2026-05-01 | **Cloud Run min-instances=1 in prod** | Eat ~$30/mo to avoid render cold-start on grief surfaces | Yes |

---

## Risk register

See `PRD.md § 11` (product risks) and `BLUEPRINT.md § 14` (engineering risks). Combined top 5 watched weekly:

1. Voice clone misuse / hallucination — gated to v2, staged
2. Memory agent ungrounded answer — staged behind grounding tests in M6
3. User uploads "the only photos I have" and we lose them — soft-delete + 90-day recovery + multi-region GCS from day 1
4. Brand drift toward "AI tool" cheapness — founder approval on every memorial-flow surface
5. COGS overrun on first 100 reels — manual cost dashboard + per-reel alert at $5

---

## Out-of-scope log (running)

Things we **explicitly will not build**, even if asked:

- Generative imagery of the deceased (still or video) — never
- Generative video of the deceased speaking new words — never in v1/v2; v3+ only with attorney sign-off
- Deepfake-style face animation on still photos — never
- Public memorial pages with comments/guestbooks — default no; revisit only with counsel
- Crypto / NFTs / "on-chain memorials"
- Live-streamed funerals
- Free tier on memorial flows (pet living-mode preview is the only free surface)
- Abandoned-cart / urgency tactics on memorial flows
- Selling, sharing, or training on user data — never

---

## Open questions

Tracked in `PRD.md § 12`. Resolved questions move into the decision log above.
