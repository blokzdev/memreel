"use client";

import { onAuthStateChanged, type User } from "firebase/auth";
import { useEffect, useState } from "react";
import { getFirebaseAuth } from "@/lib/firebase/client";

export type AuthState =
  | { status: "loading"; user: null }
  | { status: "unconfigured"; user: null }
  | { status: "signed-in"; user: User }
  | { status: "signed-out"; user: null };

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({ status: "loading", user: null });

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setState({ status: "unconfigured", user: null });
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) setState({ status: "signed-in", user });
      else setState({ status: "signed-out", user: null });
    });
    return unsub;
  }, []);

  return state;
}
