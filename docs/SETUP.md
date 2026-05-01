# memreel — Local + deploy setup

> Step-by-step for local dev, Firebase, and Vercel + `memreel.ai` domain. Do this once; we'll lean on it for the rest of v1.

---

## 1. Local development

```bash
pnpm install
cp .env.example .env.local
pnpm dev          # http://localhost:3000
pnpm typecheck    # strict TS check
pnpm lint
pnpm build        # production build sanity check
```

The marketing surface (`/`, `/tribute`, `/legacy`, `/pet`, `/pricing`, `/about`, `/legal/*`) renders without any environment variables. Sign-in degrades gracefully with a "not configured" message until Firebase is wired.

---

## 2. Firebase project — one-time setup

You'll need a Google account and a credit card (free tier is fine; we just want billing enabled so future Cloud Run / Storage usage works smoothly).

1. **Create the project**
   - https://console.firebase.google.com → **Add project** → name it `memreel-prod` (or similar)
   - Enable Google Analytics: **No** (we'll use PostHog instead, consent-gated)
   - Project will show a project ID like `memreel-prod` or `memreel-prod-12345`

2. **Enable Authentication → Google**
   - Sidebar → **Authentication** → **Get started**
   - **Sign-in method** tab → **Google** → enable
   - Set a public-facing project name (e.g. `memreel`) and a support email

3. **Enable Firestore (we'll use it from M1 onward)**
   - Sidebar → **Firestore Database** → **Create database** → start in **production** mode → choose `nam5 (us-central)` for now
   - Rules / indexes will be deployed from the repo in Phase 1.2

4. **Enable Storage (M1)**
   - Sidebar → **Storage** → **Get started** → production mode

5. **Get the web SDK config**
   - Project settings (gear icon) → **General** → scroll to **Your apps**
   - Click the **`</>`** icon → register a web app named `memreel-web`
   - Copy the `firebaseConfig` object — these are your `NEXT_PUBLIC_FIREBASE_*` values

6. **Authorized domains**
   - Authentication → **Settings** → **Authorized domains**
   - Add `localhost`, `memreel.ai`, `www.memreel.ai`, and your Vercel preview domain pattern (e.g. `memreel.vercel.app` and `memreel-*.vercel.app`)

7. **Service account (server-only — needed at M1+)**
   - Project settings → **Service accounts** → **Generate new private key**
   - Save the JSON. The values you'll add to env later:
     - `FIREBASE_ADMIN_PROJECT_ID` = `project_id`
     - `FIREBASE_ADMIN_CLIENT_EMAIL` = `client_email`
     - `FIREBASE_ADMIN_PRIVATE_KEY` = `private_key` (keep the `\n` newlines literal — Vercel handles this fine if you paste as-is)

---

## 3. Local `.env.local`

Fill in the public values from step 5 above:

```ini
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=memreel-prod.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=memreel-prod
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=memreel-prod.appspot.com
NEXT_PUBLIC_FIREBASE_APP_ID=1:...:web:...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Run `pnpm dev` again — Google sign-in should now work.

---

## 4. Vercel deployment

1. **Import the repo**
   - https://vercel.com/new → **Import Git Repository** → select `blokzdev/memreel`
   - Framework preset: **Next.js** (auto-detected)
   - Root directory: `./`
   - Build command: `pnpm build` (auto-detected)

2. **Environment variables**
   - In the import wizard or **Project → Settings → Environment Variables**
   - Add the 6 `NEXT_PUBLIC_FIREBASE_*` values
   - Set `NEXT_PUBLIC_SITE_URL=https://memreel.ai`
   - All variables: **Production, Preview, Development** scopes

3. **Deploy** → first deploy gives you a `*.vercel.app` URL.

---

## 5. Bind `memreel.ai`

1. Vercel project → **Settings → Domains**
2. Add `memreel.ai` and `www.memreel.ai`
3. Vercel will show DNS records to set at your registrar:
   - **Apex `memreel.ai`** → `A` record to `76.76.21.21` (Vercel anycast)
   - **`www.memreel.ai`** → `CNAME` to `cname.vercel-dns.com`
4. Set the DNS records at the registrar where `.ai` is registered (Namecheap / Porkbun / Dynadot etc.)
5. Wait 5–60 minutes for propagation. Vercel auto-issues HTTPS (Let's Encrypt).
6. In Vercel **Settings → Domains**, set the **redirect**: `www.memreel.ai → memreel.ai` (or the other way, matter of taste — apex is more common for brand domains).

---

## 6. Add the production domain to Firebase

After step 5 succeeds and `https://memreel.ai` is live:

- Firebase Console → Authentication → **Settings → Authorized domains**
- Confirm `memreel.ai` and `www.memreel.ai` are in the list (you added them in §2 step 6 already).

Without this, Google Sign-In will fail in production with `auth/unauthorized-domain`.

---

## 7. Smoke test the deployed app

- Visit `https://memreel.ai` → landing renders with all three mode cards.
- Click **Sign in** → Google flow → land on `/app`.
- Sign out → bounces to `/`.
- Open `/legal/privacy`, `/legal/terms`, `/legal/consent`, `/about`, `/pricing` — all render.
- Lighthouse on `/` should report ≥ 95 perf / 100 a11y.

---

## 8. What's next (Phase 1.2)

- Cookie-consent banner + analytics + Sentry (consent-gated)
- Apple Sign-In (requires Apple Developer Program)
- Email-link sign-in
- Firestore + Storage security rules deployed via `firebase deploy --only firestore:rules,storage:rules`

See `ROADMAP.md` for milestone exit criteria.
