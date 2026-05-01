# memreel — Product Requirements Document

> _The lives we keep._

**Status:** v1 in build · last updated 2026-05-01
**Owners:** founder (solo) · Claude (lead architect / engineer)
**Source-of-truth doc:** changes here drive the build. Pair with `BLUEPRINT.md` (how) and `ROADMAP.md` (when).

---

## 1. Vision

memreel is the **AI memory company** — an archive, a tribute studio, and a private memory agent for the people we love. We restore the photos and audio time has damaged, weave them into reverent reels worth keeping forever, and stand watch over the archive so the memory survives the people, the platforms, and the decades.

We are not a video editor. We are not a chatbot. We are not a funeral vendor. We are the place where a life is **kept**.

## 2. Brand promise

- **Reverent before clever.** Restraint before novelty.
- **Your originals are sacred.** We never delete them. You can export everything, anytime.
- **Human review on every memorial-flow surface.** No AI alone touches a tribute.
- **No dark patterns.** No countdowns, no fake scarcity, no urgency tactics in checkout. The moment is heavy enough.
- **Tagline:** _The lives we keep._

## 3. Personas

### P1 — The Bereaved (primary wedge)
A spouse, child, sibling, or friend in the days or weeks after a loss. Time-pressed, emotionally raw, often coordinating a service or memorial. They have a phone full of photos, a few audio messages, maybe a voicemail they can't bring themselves to delete. They need something **dignified**, **fast**, and **shareable** — a tribute reel for the service or for family who couldn't be there.
- **Urgency:** highest in the product
- **Willingness to pay:** highest (compared to funeral-home tribute video at $2–10k, our $49–299 lands as relief, not expense)
- **Channel:** word-of-mouth, funeral director referral (v2), search ("tribute video maker", "memorial slideshow")
- **Failure mode for them:** anything that feels cheap, AI-stunty, or generic. Anything that breaks mid-flow. Anything that suggests their photos are training data.

### P2 — The Memory-Keeper (Living Legacy)
Adult child of an aging parent; a grandparent who wants to leave something for grandchildren; a partner who knows their person is forgetting. Not in crisis — but aware the window is closing. Lower urgency, larger TAM, harder to convert ("I'll do it later" is the dominant failure mode).
- **JTBD:** "Help me capture them while I still can — voice, stories, photos — in a form my family will actually open in 30 years."
- **Conversion handle:** seasonal (holidays, birthdays, anniversaries), illness diagnosis, milestone birthdays.

### P3 — The Pet Person
A pet parent, alive or grieving. Treated with the **same reverence** as the human modes — pets are family. Warmer palette, gentler copy, but no condescension and no kitsch.
- **Why this persona matters:** lowest-friction first purchase. Best brand on-ramp. Strong shareability. Funds the harder personas.

### P4 — The Funeral Director (B2B, v2)
Deferred to v2. Outreach starts 30–60 days post-launch. They want a faster, better-margin tribute video service for families. Our B2B portal slots into their workflow at $299/mo flat.

## 4. Jobs To Be Done

| # | When… | I want to… | So I can… |
|---|---|---|---|
| 1 | Someone I love just died | turn the photos and audio I have into a reel for the service | give the family something worth keeping, not a slideshow |
| 2 | I'm ten years past a loss | preserve what's left of them — voice, photos, stories — somewhere permanent | stop being afraid the cloud will eat them |
| 3 | My parent is 78 and starting to forget | record their stories and answers in their own voice now | let my kids meet them later |
| 4 | My pet just passed | make something dignified, not a meme | grieve them properly |
| 5 | I want to leave a record of myself | answer prompts over time and have it edited into something coherent | speak to grandchildren I'll never meet |
| 6 | I'm holding 40 years of damaged photos | restore and organize them in one place | stop dreading the box in the closet |

## 5. The product surface — three moments, two axes

Internally modeled as **`subject_kind ∈ {person, pet}`** × **`state ∈ {living, memoriam}`** — same backend, tone driven by those two axes.

| Mode | subject_kind | state | Palette weight | Primary outcome |
|---|---|---|---|---|
| **Tribute** | person | memoriam | indigo-deep, gold restraint | Memorial reel + forever archive |
| **Living Legacy** | person | living | indigo-warm, gold accent | Recorded stories + reel + ongoing archive |
| **Pet Tribute** | pet | memoriam | warm cream + gold | Pet memorial reel |
| **Pet Living** | pet | living | warm cream + gold | Pet life reel + archive |

Same pipeline. Tone, copy, music bed, pacing, and prompts diverge based on the two axes.

## 6. Features

### 6.1 v1.0 (T+14, Tribute-only soft launch)
- Marketing landing with three mode entry points (Tribute weighted)
- Auth (Google in v1.1; Apple + Email link in v1.2)
- Tribute upload: photos, short videos, voice notes, voicemails
- **AI restoration pipeline** (Replicate): CodeFormer (face restore) + DDColor (colorize old B&W) + Real-ESRGAN (upscale). Always-on for old photos. **Before/after approval required** before reel render.
- **Genkit reel composer** (Gemini 2.5/3.x Pro): captions, beat planning, music-bed selection, pacing
- **Remotion render** on Cloud Run: 60–120s reel, 1080p, MP4 + MOV, watermarked preview
- **Stripe Checkout**: Tribute $49 one-shot
- **Resend delivery email** + signed-URL download (30-day TTL, regenerable)
- Customer Portal (Stripe-hosted) for refund / re-download
- Forever archive stub: uploads retained, no agent yet, data export available
- Sentry + PostHog (consent-gated)
- Legal: Privacy, Terms, Consent (memorial flow), DPA stub

### 6.2 v1.5 (T+30–45)
- Living Legacy + Pet modes (subject_kind/state propagation, palette swap, copy variants)
- Subscriptions: Pet Archive $9/mo · Memorial Archive $19/mo · Family Archive $39/mo
- Lifetime Memorial $299 (capped at 1,000 — counter shown publicly to enforce honesty)
- **Memory agent** (grounded retrieval over Firestore vector index). Speaks **about**, never **as**, the subject. Cites source memories. "I don't know" fallback. No first-person impersonation in v1.5.
- Story prompts (Living Legacy): weekly question delivered by email, answered by voice
- Multi-seat (Family Archive: 5 subjects, 5 seats)
- Account deletion + full export (already promised in v1.0 ToS, hardened in v1.5)

### 6.3 v2 (T+60–90)
- **Voice cloning** — staged rollout:
  1. Living-recorded subjects only (consent given personally, on file)
  2. Deceased subjects with hardened consent (next-of-kin attestation, jurisdiction gating, audible disclosure watermark, audit log, cooling-off period, takedown SLA)
- **Funeral-home B2B portal** ($299/mo flat). White-label tribute production, family handoff.
- Mobile-friendly capture (voice memo prompts, photo scan)

### 6.4 v3 horizon
- iOS app (capture-first)
- Multi-language reels (Spanish, Portuguese, Hindi, Mandarin priority)
- Estate / executor handoff (designated future stewards of the archive)
- Print companion (photo book from restored archive)

## 7. Pricing

| SKU | Price | Type | Notes |
|---|---|---|---|
| Tribute | $49 | one-shot | v1.0 launch SKU |
| Living Legacy starter | $29 | one-shot | v1.5 |
| Pet Tribute | **$29** | one-shot | **revised up from $19** — at $19 we're below COGS once restoration runs |
| Lifetime Memorial | $299 | one-shot, cap 1,000 | v1.5; counter shown on pricing page |
| Pet Archive | $9 / mo | sub | v1.5 |
| Memorial Archive | $19 / mo / subject | sub | voice clone gated to v2 |
| Family Archive | $39 / mo | sub | 5 subjects, 5 seats |
| Funeral-home portal | $299 / mo | B2B sub | v2 |

**Refund policy:** 14-day no-questions on one-shots. Subscriptions cancellable any time, prorated on the next cycle. Refunds on grief purchases are processed without friction; this is a brand value, not a cost line.

**COGS sanity (Tribute @ $49):** Replicate restoration ~$1.50–3 (depends on photo count) · Gemini compute ~$0.30–0.80 · Cloud Run render ~$0.40–1.20 · Stripe + Resend ~$2 · Storage ~$0.05/mo amortized. Target gross margin 70%+ at scale; tighter on first 100 reels while we tune.

## 8. Success metrics

### North star
- **Tribute Completion Rate** — % of started Tribute flows that reach paid delivery. v1 target: ≥ 35%.

### Activation
- Time-from-upload-start to reel-preview-shown: target ≤ 8 min @ p50, ≤ 20 min @ p95
- Restoration before/after approval rate: ≥ 90% (signal of quality)

### Quality / brand
- NPS ≥ 50 on delivered tributes (single email survey 7 days post-delivery, optional)
- Refund rate ≤ 2%
- Zero AI-disclosure or consent incidents
- Zero memorial-flow brand incidents (any user-reported "this felt cheap" is a P0)

### Funnel events (PostHog, consent-gated)
`landing_view → mode_selected → auth_completed → upload_started → upload_completed → restoration_approved → reel_preview_shown → checkout_started → checkout_completed → delivery_email_sent → download_clicked`

### Business
- v1.0 (days 1–30): 50 paid tributes
- v1.5 (days 30–90): 250 paid tributes + 100 active subscriptions
- v2 (days 90–180): 1,000 paid tributes + first 10 funeral-home accounts

## 9. Competitive landscape

| Player | What they do | Where they fall short for our user |
|---|---|---|
| **HereAfter AI** | Pre-recorded legacy chat with the living | No archive, no reel, no grief flow, no restoration |
| **StoryFile** | Pre-recorded conversational video | Studio-only originally; no AI restoration; not memorial-first |
| **Tribute.co / Forever Missed** | Static memorial pages | No AI, no reel, no restoration, low production value |
| **Funeral home tribute videos** | Bespoke slideshow video | $2–10k, 5–10 day turnaround, generic music, no archive |
| **Generic AI video tools (Runway, Pika)** | General video generation | Wrong tone entirely; no memory layer; will produce uncanny output on a tribute |
| **Photo restoration (Remini, MyHeritage)** | Single-photo restore | No reel, no archive, no agent |

**Our wedge:** the only player at the intersection of **AI-restored archive + reverent reel + private memory agent**, owned end-to-end, with the right brand voice for the moment.

## 10. Out of scope (explicit)

- Live-streamed funerals
- Public memorial pages with comments / guestbooks (privacy is the value prop; v3+ if ever)
- Generative imagery of the deceased (still photo synthesis, "what they'd look like older") — **never**
- Generative video of the deceased speaking new words — **never** in v1/v2; v3+ only with attorney sign-off and we may decide to never ship it
- Deepfake-style face animation on still photos — **never**
- Social-network features
- Free tier on memorial flows (pet living-mode may have a free preview; memorial flows do not)
- Crypto, NFTs, "on-chain memorials"

## 11. Product risks

| Risk | Severity | Mitigation |
|---|---|---|
| Voice clone of deceased misused or hallucinates | Catastrophic | Stage rollout; never in v1; consent + audit + audible disclosure; jurisdiction gating |
| Memory agent hallucinates a memory that didn't happen | Catastrophic | Grounded retrieval only, citations to source memory, "I don't know" fallback, third-person only in v1.5 |
| Restoration over-stylizes a face beyond recognition | High | Always-on before/after approval gate; user can reject any restored asset |
| User uploads "the only photos I have" and we lose them | Catastrophic | Multi-region GCS, originals never overwritten, soft-delete with 90-day recovery, signed export bundle on demand |
| Family dispute (sibling A uploads, sibling B requests removal) | High | Clear authorized-uploader attestation at upload; takedown SLA ≤ 48h; never re-upload after takedown |
| AI-disclosure law violation (CA, IL, TN, EU) | High | Audible watermark on any synthetic voice; written disclosure on delivery email; jurisdiction gating |
| Stripe dispute / chargeback on grief purchase | Medium | Generous refund policy; instant refund button in Customer Portal; never fight a grief chargeback |
| Brand drift toward "AI tool" cheapness | High (existential) | Reverent-before-clever review on every surface; founder approval on all marketing copy |
| Cost overruns on Replicate + Cloud Run at low volume | Medium | Per-job cost cap; alerting at 1.5x expected COGS; throttle on parallel restoration |
| Domain `.ai` trust drag with grief audience | Low–Medium | Brand voice compensates; consider memreel.com aliasing later |

## 12. Open product questions

- Do we offer a **free first-photo restoration** as a marketing wedge? (Lean: yes, on Pet/Legacy; never on Tribute.)
- Do we ship **physical product** (USB drive engraved with subject's name) as a Lifetime Memorial add-on? (Lean: v2 — meaningful unboxing, but adds fulfillment ops.)
- Funeral-home pricing flat $299/mo or per-tribute? (Lean: flat — predictability matters to them.)
- Do we let users **invite reviewers** before publishing the reel (sibling sign-off)? (Lean: yes, v1.5 — reduces family-dispute risk.)
