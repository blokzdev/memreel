# memreel — Engineering Blueprint

> _How we build it._ Pair with `PRD.md` (what + why) and `ROADMAP.md` (when).

**Status:** v1 in build · last updated 2026-05-01

---

## 1. Architecture overview

```
┌──────────────────────────────────────────────────────────────────────┐
│                      Browser (Next.js 15 App Router)                 │
│  Marketing · Auth · Upload UI · Restore approval · Reel preview · App│
└───────────────┬───────────────────────────────────────┬──────────────┘
                │                                       │
                │ Server Components / Route Handlers    │ Firebase Auth
                ▼                                       ▼
┌─────────────────────────────────┐      ┌─────────────────────────────┐
│   Vercel (Next.js runtime)      │      │   Firebase Auth (Google,    │
│   - Server actions              │      │   Apple v1.2, Email link)   │
│   - Stripe webhooks             │      └─────────────────────────────┘
│   - Genkit flow entrypoints     │
└──────┬───────────────┬──────────┘
       │               │
       │               │ enqueue
       ▼               ▼
┌──────────────┐  ┌────────────────────────┐
│ Firestore    │  │ Cloud Tasks            │──┐
│ + vector idx │  │ (queues, retries)      │  │
│ Firebase Stg │  └────────────────────────┘  │
└──────┬───────┘                ┌──────────────┘
       │                        ▼
       │                ┌────────────────────────┐
       │                │ Cloud Run workers      │
       │                │  - Restoration runner  │──► Replicate (CodeFormer / DDColor / Real-ESRGAN)
       │                │  - Genkit planner      │──► Gemini 2.5/3.x Pro (multimodal)
       │                │  - Remotion renderer   │──► outputs MP4/MOV → Firebase Storage
       │                │  - TTS runner          │──► Gemini TTS (v1) / ElevenLabs (v2 gated)
       │                └────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────┐
│ Stripe (Checkout, Portal, Webhooks)          │
│ Resend (transactional email)                 │
│ Sentry + PostHog (consent-gated)             │
└──────────────────────────────────────────────┘
```

## 2. Stack & rationale

| Layer | Choice | Why | Risk / fallback |
|---|---|---|---|
| Frontend | Next.js 15 App Router, TS strict, Tailwind v4, shadcn/ui | Server components fit our "render once, render right" reverence; shadcn lets us customize without UI-kit baggage | None |
| Hosting | Vercel | Zero-config Next.js + edge for marketing | Cloud Run fallback if cold-starts hurt |
| Auth | Firebase Auth (Google v1.1; Apple + Email link v1.2) | First-class Google, mature, cheap, plays nice with Firestore security rules | Clerk if Firebase Auth blocks us |
| DB | Firestore + native vector search | Realtime, scoped security rules, vector built-in for memory agent | Pinecone/Turbopuffer swap if recall quality fails @ ≥ 1k memories/subject |
| Storage | Firebase Storage (GCS under the hood) | Originals + derivatives, signed URLs, lifecycle rules | None |
| AI orchestration | Genkit | Typed flows, observability, fits Gemini-first design | Direct SDK if Genkit blocks |
| LLM (multimodal) | Gemini 2.5 / 3.x Pro | Best-in-class multimodal (vision + audio + text), cheap caching, long context for archive Q&A | Claude as second opinion / fallback for high-stakes copy |
| TTS (default) | Gemini TTS | Bundled, good quality, no extra vendor in v1 | ElevenLabs |
| Voice clone | ElevenLabs (v2 only, gated) | Best quality, has consent infra | Resemble if ElevenLabs blocks |
| Photo restoration | Replicate (CodeFormer + DDColor + Real-ESRGAN) | Pay-per-use, no GPU ops | Self-host on Cloud Run GPU if Replicate cost or cold-start hurts |
| Render | Remotion v4 on Cloud Run | Code-as-video, full control, deterministic | Shotstack as managed fallback |
| Queue | Cloud Tasks → Cloud Run | Native GCP retries + concurrency caps | Inngest if we outgrow Cloud Tasks DX |
| Payments | Stripe Checkout + Customer Portal + Webhooks | Lowest-friction reverence; portal handles refunds without us building UI | None |
| Email | Resend | DX, deliverability, React Email templates | Postmark fallback |
| Errors | Sentry | Standard | None |
| Analytics | PostHog (consent-gated) | Funnel + product analytics + feature flags + session replay (off on memorial flows) | None |

## 3. Repo layout

```
memreel/
├── README.md
├── docs/
│   ├── PRD.md
│   ├── BLUEPRINT.md
│   └── ROADMAP.md
├── app/                            # Next.js 15 App Router
│   ├── (marketing)/
│   │   ├── page.tsx                # /
│   │   ├── tribute/page.tsx        # /tribute
│   │   ├── legacy/page.tsx         # /legacy
│   │   ├── pet/page.tsx            # /pet
│   │   ├── pricing/page.tsx
│   │   ├── about/page.tsx
│   │   └── legal/{privacy,terms,consent}/page.tsx
│   ├── (auth)/
│   │   ├── sign-in/page.tsx
│   │   └── callback/route.ts
│   ├── (app)/
│   │   ├── app/page.tsx            # authenticated home
│   │   ├── tribute/new/page.tsx    # upload flow (v1.0)
│   │   ├── tribute/[id]/page.tsx   # status, restore approval, preview
│   │   └── settings/page.tsx
│   ├── api/
│   │   ├── stripe/
│   │   │   ├── checkout/route.ts
│   │   │   └── webhook/route.ts
│   │   └── render/callback/route.ts
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                         # shadcn primitives
│   ├── brand/                      # Wordmark, EyebrowLabel, PalettePreview
│   ├── marketing/                  # Hero, ModeCard, HowItWorks, TrustStrip
│   ├── tribute/                    # Uploader, RestorePairCard, ReelPreview
│   └── app/                        # Sidebar, ProjectCard
├── lib/
│   ├── firebase/
│   │   ├── client.ts               # client SDK init
│   │   ├── admin.ts                # admin SDK (server-only)
│   │   └── auth.ts                 # session helpers
│   ├── stripe/
│   ├── genkit/
│   │   ├── flows/
│   │   │   ├── caption-photo.ts
│   │   │   ├── plan-reel.ts
│   │   │   └── memory-agent.ts     # v1.5
│   │   └── client.ts
│   ├── replicate/
│   ├── remotion/                   # render entry, project clients
│   ├── analytics/                  # consent-gated PostHog wrapper
│   ├── consent/                    # cookie banner, audit log helpers
│   └── brand/                      # tokens, motion, typography
├── remotion/                       # Remotion project (composition source)
│   ├── compositions/Tribute.tsx
│   ├── compositions/Legacy.tsx
│   ├── compositions/Pet.tsx
│   └── Root.tsx
├── workers/                        # Cloud Run worker entrypoints
│   ├── restore/
│   ├── render/
│   └── tts/
├── firestore.rules
├── storage.rules
├── firestore.indexes.json
├── public/
├── .env.example
├── tailwind.config.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 4. Firestore data model

All collections multi-tenant by `ownerUid`. Family Archive (v1.5) introduces `seats[]`.

### 4.1 Top-level collections

```
users/{uid}
  - email
  - displayName
  - photoURL
  - createdAt
  - consent: { tos: ts, privacy: ts, memorialFlow?: ts, voiceClone?: ts }
  - stripeCustomerId
  - plan: 'free' | 'pet_archive' | 'memorial_archive' | 'family_archive' | 'lifetime'

subjects/{subjectId}
  - ownerUid
  - kind: 'person' | 'pet'
  - state: 'living' | 'memoriam'
  - displayName
  - relationToOwner: string
  - bornAt?, passedAt?
  - palette: 'memoriam' | 'living' | 'pet'
  - seatUids: string[]            // family archive
  - createdAt, updatedAt

subjects/{subjectId}/memories/{memoryId}
  - kind: 'photo' | 'video' | 'audio' | 'note' | 'story'
  - storage: { originalPath, restoredPath?, thumbPath? }
  - meta: { takenAt?, place?, peopleNamed?: [], caption? }
  - aiCaption?                    // Gemini-generated, owner-approved
  - aiTags?: []
  - vector?: number[]             // Firestore vector field (memory agent retrieval)
  - restoration?: {
        status: 'none'|'pending'|'ready'|'approved'|'rejected',
        before, after,
        models: ['codeformer','ddcolor','real-esrgan'],
        approvedBy, approvedAt
    }
  - audit: [{ at, by, action, ip?, ua? }]
  - createdAt

subjects/{subjectId}/reels/{reelId}
  - status: 'draft'|'planning'|'rendering'|'preview_ready'|'paid'|'delivered'|'failed'
  - mode: 'tribute'|'legacy'|'pet'
  - durationSec
  - plan: { beats: [...], musicBedId, narrationVoiceId }
  - render: { jobId, previewUrl, finalUrl?, watermarkUrl, durationMs, costCents }
  - stripe: { checkoutSessionId?, paymentIntentId?, paid?: bool }
  - delivery: { emailedTo, emailSentAt, downloadCount }
  - createdAt, updatedAt

orders/{orderId}                  // Stripe-side mirror
  - ownerUid, subjectId, reelId
  - sku: 'tribute'|'legacy_starter'|'pet_tribute'|'lifetime_memorial'
  - amount, currency
  - stripeSessionId, stripePaymentIntentId, status
  - createdAt

subscriptions/{stripeSubId}       // mirror of Stripe sub state
  - ownerUid
  - sku, priceId, status, currentPeriodEnd
  - subjectIds: []                // for memorial_archive (per-subject billing)
  - createdAt, updatedAt

audit/{auditId}                   // append-only, never edited
  - ownerUid, subjectId?, reelId?, action, meta, at
  - retain forever; required for consent + voice-clone provenance

consentDocs/{docId}               // signed consent docs (memorial flow, voice clone)
  - ownerUid, subjectId, kind, version, signedAt, ip, ua, attestations: [...]
  - never deleted

inviteSeats/{inviteId}            // Family Archive
  - subjectId, invitedEmail, role, status
```

### 4.2 Indexes

- `subjects` ordered by `(ownerUid, updatedAt desc)`
- `memories` ordered by `(subjectId, createdAt desc)` and `(subjectId, restoration.status)`
- `reels` ordered by `(ownerUid, updatedAt desc)` and `(subjectId, status)`
- `orders` by `(ownerUid, createdAt desc)`
- Vector index on `memories.vector` (768d if Gemini embedding-001, 1536d if text-embedding-3-large) — chosen at v1.5

## 5. Storage layout (Firebase Storage / GCS)

```
/u/{uid}/s/{subjectId}/originals/{memoryId}.{ext}     # never overwritten, never deleted (soft-delete only)
/u/{uid}/s/{subjectId}/restored/{memoryId}.{ext}
/u/{uid}/s/{subjectId}/thumbs/{memoryId}.webp
/u/{uid}/s/{subjectId}/reels/{reelId}/preview.mp4     # watermarked
/u/{uid}/s/{subjectId}/reels/{reelId}/final.mp4       # gated by paid=true
/u/{uid}/s/{subjectId}/reels/{reelId}/final.mov
/u/{uid}/s/{subjectId}/exports/{ts}.zip               # full export bundles
```

- Lifecycle: originals → standard → nearline @ 90 days idle → archive @ 365 days idle. **Never auto-deleted.**
- Soft-delete bucket with 90-day recovery on user deletion of any asset.
- Signed URLs only — no public read on any user content, ever.

## 6. Auth & security

### 6.1 Auth
- Firebase Auth, Google v1.1; Apple + Email link v1.2.
- Server-side session via Firebase Admin SDK + signed session cookies (httpOnly, secure, SameSite=Lax, 14d).
- Idle timeout 14 days; forced re-auth before voice-clone consent flow (v2).

### 6.2 Firestore rules (sketch — full version in `firestore.rules`)
```
match /users/{uid} {
  allow read, write: if request.auth.uid == uid;
}
match /subjects/{subjectId} {
  allow read: if isOwnerOrSeat(subjectId);
  allow create: if request.auth != null && request.resource.data.ownerUid == request.auth.uid;
  allow update, delete: if isOwner(subjectId);
}
match /subjects/{subjectId}/memories/{memId} {
  allow read: if isOwnerOrSeat(subjectId);
  allow create, update, delete: if isOwner(subjectId);
}
match /audit/{auditId} {
  allow read: if isOwner(resource.data.subjectId);
  allow write: if false;            // server-only via Admin SDK
}
match /consentDocs/{docId} {
  allow read: if isOwner(resource.data.subjectId);
  allow write: if false;            // server-only
}
```

### 6.3 Storage rules
- All paths require `request.auth.uid == {uid}` parsed from path.
- `final.mp4` / `final.mov` paths gated by a server-issued signed URL after Stripe webhook confirms payment; client can never read these directly.
- Originals path: client read for the owner only; no public/share path in v1.

### 6.4 Privacy
- **PII inventory:** email, display name, photo URL, uploaded media (which contains likeness PII of subjects).
- **Data residency:** US-central by default; EU bucket added when first paying EU customer hits `/eu/` (v1.5).
- **Consent gates:**
  - Memorial flow: confirm-and-attest checkbox at upload (uploader is authorized).
  - Voice clone (v2): notarized-style attestation + jurisdiction gating + cooling-off period.
- **No analytics events fire pre-consent.** PostHog wrapped in `lib/analytics` that no-ops without consent.
- **Session replay disabled on memorial flows.** Always.
- **Right to delete:** in-app button → 30-day soft-delete → permanent purge → audit retained (no PII) for compliance.
- **Right to export:** signed ZIP of originals + restored + reels, generated on demand, emailed link.
- **No training on user data, ever.** Stated in ToS, enforced by vendor contracts (OpenAI/Anthropic/Replicate/Gemini all support no-train flags or are configured as such).

## 7. AI pipeline

### 7.1 Genkit flows (v1.0)
- `caption-photo` — Gemini multimodal → caption + tags + extracted dates / places / people-mentioned. Owner-approved before becoming canonical.
- `plan-reel` — input: subject metadata + selected memories + duration + mode → output: structured beat plan (intro, life-arc beats, closing) with per-beat asset assignment, narration text, music-bed key, pacing.
- `narrate` — Gemini TTS over the narration script. v1: single voice per mode. v2: voice-clone gated.
- `render-tribute` — Cloud Run handoff to Remotion with the beat plan + asset signed URLs.

### 7.2 Memory agent (v1.5)
- Vector retrieval over `memories.vector`.
- **Strict grounding:** answer must cite at least one memory with link/anchor; if no memory supports the answer, fallback to "I don't have a memory of that."
- **Third-person voice only.** "Mom's photos from 1978 show her at the lake" — never "I remember the lake."
- Profanity / abuse + sensitive-topic filter.
- All Q&A logged with retrieved-memory citations for audit.

### 7.3 Voice clone (v2, gated)
- Stage 1: living subjects, consent given personally and verified.
- Stage 2: deceased subjects with hardened consent flow:
  - Next-of-kin attestation (legal language)
  - Death verification (obit link or upload)
  - Jurisdiction check (NY, IL, CA, TN, EU — region-specific gating + disclosures)
  - Cooling-off (24h between consent and first synthesis)
  - **Audible disclosure** at start of any cloned-voice output ("This is a memreel-restored voice")
  - Audit log entry per synthesis
  - Takedown SLA ≤ 48h, no-questions
- ElevenLabs API only after stage gates clear.

## 8. Restoration pipeline

```
upload → thumb generated client-side → Firestore memory doc { restoration.status: 'pending' }
       → Cloud Tasks enqueue → Cloud Run restore worker
       → Replicate parallel calls (per-photo): CodeFormer → DDColor (if B&W) → Real-ESRGAN
       → write restored asset to /restored/, update memory doc
       → owner sees before/after pair card → approves or rejects
       → only approved memories are eligible for reel composition
```

- **Concurrency cap** per user: 6 in-flight restorations (avoid rate-limit + cost spikes).
- **Per-job cost cap**: $0.50 per asset; if exceeded, mark failed and surface gracefully.
- **Idempotency:** restoration keyed by `(memoryId, modelChain hash)`; re-runs reuse cached output.
- **Cold start mitigation:** keep one warm Replicate prediction per model with a low-cost ping every 10 min during business hours.

## 9. Render pipeline (Remotion / Cloud Run)

- Remotion project lives in `/remotion`. Single `Root.tsx` registers `Tribute`, `Legacy`, `Pet` compositions. All three share base components (KenBurnsImage, NarrationTrack, BeatTransition).
- Cloud Run service `memreel-render` exposes `POST /render` with auth (signed JWT from Vercel server actions). Receives beat plan + asset URLs. Renders to `/tmp`, uploads to Firebase Storage, callback to `/api/render/callback`.
- Watermarked **preview** rendered at 720p, MP4 only, with subtle "memreel preview" overlay. Final 1080p MP4 + MOV gated behind `paid=true`.
- Render time budget: ≤ 8 min p50, ≤ 20 min p95 for a 90s reel @ 1080p.
- Concurrency: max 4 simultaneous renders per Cloud Run instance; Cloud Tasks enforces queue depth.

## 10. Stripe integration

- **SKUs created in Stripe Dashboard** (not via API) so prices can be edited without deploys. IDs read from env.
- **Checkout** via `app/api/stripe/checkout/route.ts` — server creates session, returns URL.
- **Webhook** at `app/api/stripe/webhook/route.ts` — verifies signature, dispatches:
  - `checkout.session.completed` → mark `reels/{reelId}.stripe.paid = true`, generate signed final URL, fire delivery email
  - `customer.subscription.{created,updated,deleted}` → mirror to `subscriptions/`
  - `charge.refunded` → revoke download (best-effort, don't fight)
- **Customer Portal**: configure for refunds, payment-method changes, invoices, subscription cancel. Linked from `/settings`.
- **No abandoned-cart automation** on memorial flows. (Pet living mode may reach out gently; memorial flows never.)

## 11. Email (Resend)

- React Email templates in `emails/`.
- Transactional only. No marketing list in v1.
- Templates: `welcome`, `tribute_ready`, `tribute_delivered`, `restore_approval_needed`, `subscription_started`, `refund_confirmed`, `export_ready`.
- Subject lines reverent. No exclamation marks on memorial-flow emails. No emojis.

## 12. Observability

- **Sentry** on web + workers; user context = uid (no PII).
- **PostHog** consent-gated; feature flags drive A/B on non-memorial surfaces only.
- **Structured logs** to GCP Cloud Logging from workers.
- **Cost dashboard** (manual v1, weekly): Replicate spend per reel, Cloud Run minutes per reel, Gemini token spend per reel. Alert if any single reel exceeds $5 COGS.

## 13. Environment variables

```
# Public (NEXT_PUBLIC_*)
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_POSTHOG_KEY
NEXT_PUBLIC_POSTHOG_HOST
NEXT_PUBLIC_SENTRY_DSN
NEXT_PUBLIC_SITE_URL=https://memreel.ai

# Server-only
FIREBASE_ADMIN_PROJECT_ID
FIREBASE_ADMIN_CLIENT_EMAIL
FIREBASE_ADMIN_PRIVATE_KEY            # PEM, escape \n in Vercel UI
FIREBASE_STORAGE_BUCKET

GEMINI_API_KEY
GENKIT_ENV=production

REPLICATE_API_TOKEN

ELEVENLABS_API_KEY                    # v2 only

STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
STRIPE_PRICE_TRIBUTE
STRIPE_PRICE_LEGACY_STARTER
STRIPE_PRICE_PET_TRIBUTE
STRIPE_PRICE_LIFETIME
STRIPE_PRICE_PET_ARCHIVE
STRIPE_PRICE_MEMORIAL_ARCHIVE
STRIPE_PRICE_FAMILY_ARCHIVE

RESEND_API_KEY
RESEND_FROM="memreel <hello@memreel.ai>"

CLOUD_RUN_RENDER_URL
CLOUD_RUN_RENDER_AUDIENCE             # for OIDC
GCP_TASKS_QUEUE_RESTORE
GCP_TASKS_QUEUE_RENDER
GCP_PROJECT_ID
GCP_LOCATION=us-central1

SENTRY_AUTH_TOKEN
NODE_ENV
```

`.env.example` checked in. Real values only in Vercel + GCP Secret Manager.

## 14. Engineering risks

| Risk | Severity | Mitigation |
|---|---|---|
| Replicate cold-start (30–60s) breaks UX | Medium | Warm-pings + progress UI + pre-fetch first image while user is still uploading |
| Cloud Run render cold-start | Medium | min-instances=1 in prod (one always warm); accept ~$30/mo cost |
| Firestore vector recall degrades >1k memories/subject | Medium | Plan a Pinecone/Turbopuffer escape hatch in `lib/vector` interface |
| Genkit flow versioning during fast iteration | Low | Pin Genkit SDK; semver flow names |
| Remotion font/asset bundling on Cloud Run | Low | Bake fonts into the container; deterministic build hash |
| Stripe webhook race (delivery email fires before final asset uploaded) | Medium | Webhook waits for `final.mp4` existence with bounded retry; otherwise enqueue and email on render-callback |
| Gemini quota / rate limits | Low | Per-flow rate limiter; Claude as second-opinion fallback only on caption / planning |
| Apple Sign-In setup complexity | Low | Deferred to v1.2 |
| `.env` drift between local / preview / prod | Low | `lib/env.ts` Zod-validated env loader, fails fast on missing |
| GDPR if EU traffic before EU bucket | Medium | Geo-block `/checkout` for EU until v1.5 EU bucket; or accept US-only DPA disclosure with explicit consent |

## 15. Testing strategy

- **Unit:** Vitest on `lib/**` — Genkit flow IO, Stripe webhook handlers, env loader, consent gate logic.
- **Integration:** Playwright on golden-path flows — landing → auth → upload → restore approval → checkout → delivery email render.
- **Visual:** Storybook for brand primitives (`Wordmark`, `ModeCard`, `RestorePairCard`) — manual review per change.
- **Smoke (preview deploys):** Lighthouse CI on `/`, `/tribute`, `/legacy`, `/pet`. Block merges below 90 perf / 100 a11y.
- **Manual review gates:** every memorial-flow copy change requires founder sign-off pre-merge.

## 16. CI/CD

- Vercel preview on every PR.
- GitHub Actions: typecheck, lint, vitest, playwright (on `app` paths only, gated by labels), Lighthouse CI.
- `main` → production deploy, gated by all checks + manual promote on Vercel for memorial-flow changes.
- Cloud Run workers deployed via `gcloud run deploy` from a separate workflow when `workers/**` changes.

## 17. Decision log (engineering)

See `ROADMAP.md § Decision log` for the running list. Engineering-relevant entries are mirrored there.
