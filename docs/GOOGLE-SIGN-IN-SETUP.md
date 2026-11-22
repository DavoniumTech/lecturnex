# LECTURENEX Google sign-in setup

## What the app now does

1. Firebase Authentication opens the Google sign-in window.
2. Firebase returns Google's verified ID token.
3. LECTURENEX exchanges that Google token with Supabase Auth using `signInWithIdToken`.
4. Supabase creates the session used by the existing lecturer profiles, courses, documents and row-level security.

Firebase is not replacing Supabase Auth or the database. Email/password sign-in remains available.

## Firebase project

The public Firebase Web App configuration for project `lecturenex` is already included in `src/lib/config.ts`. The Firebase Google provider must be enabled, and the production domain must be authorised:

- Firebase Console → Authentication → Settings → Authorized domains
- Add `lecturenex.davoniumtech.com` exactly as the hostname only (no `https://`, path, slash, or the misspelled `lecturnex` variant).
- Keep `lecturenex.firebaseapp.com` in the list
- The authorised-domain setting is separate from the Google provider toggle. A Firebase `auth/unauthorized-domain` error means this hostname is missing from this list.

Do not enable Firebase Hosting, Firestore or Firebase Storage for this integration.

## Required Supabase Google provider connection

Firebase project setup and enabling Google in Firebase do not automatically enable Google in Supabase. Supabase must be configured to verify the same Google Web OAuth client that Firebase uses.

1. In Firebase Console, open Authentication → Sign-in method → Google.
2. Expand **Web SDK configuration** and note the **Web client ID**. The provider configuration also contains the web client secret used by Firebase.
3. Open the Supabase project `nldydufapvnnajmsbubb`.
4. Go to Authentication → Sign In / Providers → Google and enable Google.
5. Enter the Firebase Google **Web client ID** and its matching **Web client secret**, then save.
6. Keep the secret inside the Supabase dashboard only. Never add it to this repository, a Vite `VITE_*` variable, or a chat message.

Use the same client ID that Firebase uses for this web app. A mismatched client ID will cause Supabase to reject Google's ID token.

## Testing

After Supabase's Google provider is saved:

1. Open `https://lecturenex.davoniumtech.com/` in a normal browser tab.
2. Choose **Continue with Google** and finish the Google account selection.
3. Confirm the app returns with a signed-in Supabase session and opens the lecturer setup or workspace.
4. Sign out and test the existing email/password sign-in to confirm it still works.

If Firebase reports an unauthorized domain, add `lecturenex.davoniumtech.com` in Firebase Authentication → Settings → Authorized domains.

If LECTURENEX reports that the Google provider is not enabled, return to Supabase Authentication → Sign In / Providers → Google and verify the client ID and secret were saved.

## Security notes

- Firebase web API keys and app IDs identify a browser app; they are not substitutes for private credentials.
- The Google OAuth client secret belongs only in the Supabase provider settings.
- Supabase publishable keys are intended for browser use. Never expose a Supabase secret/service-role key.
- Google sign-in continues to issue a Supabase user UUID, preserving the existing database ownership model.


## Troubleshooting: Firebase shows `auth/internal-error`

This error is raised by Firebase before LECTURENEX sends Google's ID token to Supabase. It is not caused by the course workspace or the Supabase database.

In Firebase Console:

1. Open **Authentication → Sign-in method → Google**.
2. Switch Google off and Save.
3. Reopen Google, switch it on and Save again.
4. Reopen the Google provider and confirm its **Web client ID** and **Web client secret** match the web OAuth client shown under the Google OAuth credentials for this Firebase project.
5. Open **Authentication → Settings → Authorized domains** and confirm `lecturenex.davoniumtech.com` is listed. Keep `lecturenex.firebaseapp.com` listed too.
6. In Project settings → General → Your apps → LECTURENEX Web, confirm the API key is the same one in `src/lib/config.ts`. If the API key has API restrictions, Firebase Authentication must be allowed.

Firebase's troubleshooting guide recommends checking that the Google provider's OAuth client ID and secret match the web client and, when the provider client is invalid, disabling and re-enabling Google to refresh the provider configuration.

After Firebase's Google login succeeds, Supabase still needs its Google provider configured with the same Web client ID and matching secret. This repository intentionally does not contain the OAuth client secret.


## Hosting security policy and the correct domain values

The production app is served at `https://lecturenex.davoniumtech.com`. Add the hostname `lecturenex.davoniumtech.com` (without the scheme) to Firebase Authentication → Settings → Authorized domains.

Keep the Firebase Web app's `authDomain` as `lecturenex.firebaseapp.com`. This is the Firebase-hosted authentication handler domain; it must not be replaced with the Cloudflare app hostname unless Firebase Hosting is deliberately configured as the auth handler.

The Cloudflare static asset security header in `public/_headers` must allow Firebase Authentication's documented Google API loader at `https://apis.google.com/js/api.js`. LECTURENEX's policy now allows that loader through `script-src`, the Firebase auth helper frame through `frame-src`, and Firebase's Identity Toolkit / Secure Token endpoints through `connect-src`. These are explicit host allowances; the policy does not use a wildcard HTTPS source.

The Firebase Web API key in `src/lib/config.ts` must match the value shown in Project settings → General → Your apps → LECTURENEX Web exactly. It is a public browser configuration value, not the Google OAuth client secret.

The previous browser error `Loading the script https://apis.google.com/js/api.js violates Content Security Policy` was caused by the site's `script-src` allowlist, before Firebase could complete the Google popup flow. It was not evidence that the application URL or Supabase session exchange was wrong.
