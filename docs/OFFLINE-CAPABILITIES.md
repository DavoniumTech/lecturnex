# LECTURENEX offline access

## What is available offline

- The installable PWA app shell and versioned JavaScript/CSS assets are cached by the service worker after the app has been opened online.
- The most recently cached lecturer profile, courses and generated library documents can be read from this device.
- Offline notes and saved task forms are stored in IndexedDB, with the previous localStorage store retained as a compatibility fallback.
- A saved academic task can be resumed later. Its task settings are saved locally; pasted research/source text is deliberately excluded. The Offline Drafts page separates resumable task forms from personal notes and keeps the local-storage privacy warning visible.
- Offline notes and task drafts can be exported through an explicit JSON backup download and imported into another browser. Imports validate the LECTURENEX schema and merge by draft ID and saved timestamp; they never upload drafts to Supabase. Backup files may contain private teaching notes, so users should store them securely.

## Background AI generation

- Starting an AI task sends it to the LECTURENEX server as a background job. Leaving the Create page or closing the browser does not cancel a job that has already been accepted by the server.
- The generated document is saved to the lecturer's private Library and the existing academic-completion notification is sent to that lecturer's account. Outside-app push delivery requires the lecturer to enable browser notifications.
- The browser saves a local recovery copy of task settings before starting generation. Pasted source text is deliberately excluded from that local recovery copy.
- Server background work is subject to the Supabase Edge Function execution limit. If a task cannot finish within that limit, its status is marked failed and its local recovery copy remains available for retry.

## What still needs the internet

- Supabase sign-in verification and cloud synchronisation.
- Creating, editing or archiving cloud courses and profile records.
- Creating or editing saved library documents in Supabase.
- AI generation and provider calls.

The offline workspace is read-only for cloud records. It does not queue cloud mutations, avoiding duplicate writes and unresolved conflicts when connectivity returns.

## Storage and privacy

- Settings shows device storage estimates and whether the browser grants persistent storage.
- Persistent storage can reduce automatic browser cleanup, but it is not a guarantee and does not encrypt data. IndexedDB opening timeouts fall back to the compatibility copy without leaving a late-opened database connection behind.
- Cached workspace records and offline drafts are kept in this browser on this device. Do not store confidential student records or unpublished examination content in offline drafts.
- Sign-out clears account-scoped cached workspace data and local offline drafts.
- Exported JSON backups include offline draft content and task options. Store backup files privately; importing them restores drafts on this device only and never uploads them to Supabase.
