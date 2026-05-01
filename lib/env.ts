/**
 * Zod-validated env loader.
 *
 * Public (NEXT_PUBLIC_*) vars are safe in the browser. Server-only vars
 * (Firebase Admin, Stripe secret, Gemini key, etc.) MUST NOT be accessed
 * from client components.
 *
 * In Phase 1.1 we keep this minimal — only what's needed for Auth + landing.
 * Later phases extend this file.
 */
import { z } from "zod";

const publicSchema = z.object({
  NEXT_PUBLIC_FIREBASE_API_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: z.string().min(1).optional(),
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: z.string().min(1).optional(),
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: z.string().min(1).optional(),
  NEXT_PUBLIC_FIREBASE_APP_ID: z.string().min(1).optional(),
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: z.string().min(1).optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("https://memreel.ai"),
});

const _publicEnv = publicSchema.safeParse({
  NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

if (!_publicEnv.success) {
  // We log but do not throw at module load — this lets the marketing surface
  // render even before Firebase is wired. Auth pages check `firebaseConfigured()`
  // and gracefully degrade.
  console.warn("[memreel] public env validation issues:", _publicEnv.error.flatten().fieldErrors);
}

export const publicEnv = _publicEnv.success ? _publicEnv.data : publicSchema.parse({});

export function firebaseConfigured(): boolean {
  return Boolean(
    publicEnv.NEXT_PUBLIC_FIREBASE_API_KEY &&
      publicEnv.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      publicEnv.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
      publicEnv.NEXT_PUBLIC_FIREBASE_APP_ID,
  );
}
