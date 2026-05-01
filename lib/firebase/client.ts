"use client";

import { type FirebaseApp, getApps, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  type Auth,
  getAuth,
  signInWithPopup,
  signOut as fbSignOut,
} from "firebase/auth";
import { firebaseConfigured, publicEnv } from "@/lib/env";

let _app: FirebaseApp | null = null;
let _auth: Auth | null = null;

function getApp(): FirebaseApp | null {
  if (!firebaseConfigured()) return null;
  if (_app) return _app;
  const config = {
    apiKey: publicEnv.NEXT_PUBLIC_FIREBASE_API_KEY!,
    authDomain: publicEnv.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
    projectId: publicEnv.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
    storageBucket: publicEnv.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: publicEnv.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: publicEnv.NEXT_PUBLIC_FIREBASE_APP_ID!,
  };
  _app = getApps()[0] ?? initializeApp(config);
  return _app;
}

export function getFirebaseAuth(): Auth | null {
  if (_auth) return _auth;
  const app = getApp();
  if (!app) return null;
  _auth = getAuth(app);
  return _auth;
}

export async function signInWithGoogle() {
  const auth = getFirebaseAuth();
  if (!auth) throw new Error("Firebase not configured");
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return signInWithPopup(auth, provider);
}

export async function signOut() {
  const auth = getFirebaseAuth();
  if (!auth) return;
  await fbSignOut(auth);
}
