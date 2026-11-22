import { getApp, getApps, initializeApp } from "firebase/app";
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  signInWithPopup,
} from "firebase/auth";
import { FIREBASE_CONFIG, GOOGLE_AUTH_ENABLED } from "./config";

export interface FirebaseGoogleTokens {
  idToken: string;
  accessToken?: string;
}

let authPromise: ReturnType<typeof createFirebaseAuth> | null = null;

function createFirebaseAuth() {
  if (!GOOGLE_AUTH_ENABLED) {
    throw new Error("Firebase Google sign-in is not configured for this app.");
  }

  const firebaseApp = getApps().some((candidate) => candidate.name === "[DEFAULT]")
    ? getApp()
    : initializeApp(FIREBASE_CONFIG);
  const auth = getAuth(firebaseApp);

  return setPersistence(auth, browserLocalPersistence).then(() => auth);
}

function getFirebaseAuth() {
  if (!authPromise) authPromise = createFirebaseAuth();
  return authPromise;
}

/** Warm up Firebase before enabling the button so popup creation stays within the click gesture. */
export async function prepareFirebaseGoogleAuth(): Promise<void> {
  await getFirebaseAuth();
}

/**
 * Firebase performs the Google sign-in and returns Google's OIDC credential.
 * LECTURENEX then exchanges that Google token with Supabase Auth so the app
 * continues using the existing Supabase UUID identities, RLS policies and data.
 */
export async function signInWithFirebaseGoogle(): Promise<FirebaseGoogleTokens> {
  const auth = await getFirebaseAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  const result = await signInWithPopup(auth, provider);
  const credential = GoogleAuthProvider.credentialFromResult(result);

  if (!credential?.idToken) {
    throw new Error("Google did not return an identity token. Please try again.");
  }

  return {
    idToken: credential.idToken,
    ...(credential.accessToken ? { accessToken: credential.accessToken } : {}),
  };
}
