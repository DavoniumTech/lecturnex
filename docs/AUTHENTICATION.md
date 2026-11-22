# LECTURENEX authentication

LECTURENEX uses **Supabase Auth with email and password** as its only sign-in method.

## Sign-in and account creation

- Account creation uses Supabase Auth email/password sign-up.
- Sign-in uses Supabase Auth password sign-in.
- Password recovery uses Supabase Auth email recovery.
- Email confirmation, sign-up policy and password requirements are managed in the Supabase project's Authentication settings.
- Supabase user UUIDs continue to own lecturer profiles, courses and saved academic documents.

## Project settings

- Supabase project reference: `nldydufapvnnajmsbubb`
- Production application: `https://lecturenex.davoniumtech.com/`

The browser app uses the Supabase project URL and its publishable key. Never expose a Supabase secret/service-role key in frontend code, Vite environment variables, GitHub, or this document.

## Provider scope

Google sign-in and Firebase Authentication are not used by the current LECTURENEX app. The app does not load the Firebase SDK, request Google OAuth credentials, or send Google identity tokens to Supabase.

Keep the app's authentication provider as Supabase email/password. The current account registration, login, password recovery, lecturer profiles and workspace data all continue through Supabase Auth.

## Future applications

A future, separate application can be evaluated for Firebase Authentication if there is a clear requirement. That decision should not change the identity provider or database ownership model of this existing LECTURENEX project without a planned migration.
