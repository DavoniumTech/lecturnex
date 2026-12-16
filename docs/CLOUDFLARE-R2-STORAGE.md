# LECTURENEX private file storage — Cloudflare R2

## Target architecture

- Supabase Auth, Postgres, Edge Functions, subscription entitlements, AI and notifications remain in place.
- Cloudflare R2 is the private object store for uploaded source files and optional saved PDF/PowerPoint exports.
- Postgres stores ownership, display metadata, MIME type, byte size, R2 bucket name and object key. File bytes are not stored in Postgres.
- The browser receives short-lived presigned URLs only. R2 access credentials remain in Supabase Edge Function secrets.

## Edge Function secrets

Set these names in Supabase Edge Function Secrets. Never add their values to Git or the browser bundle.

- R2_ACCOUNT_ID — Cloudflare account ID.
- R2_ENDPOINT — optional full HTTPS S3 endpoint. If omitted, the function constructs it from R2_ACCOUNT_ID.
- R2_BUCKET_NAME — exact private R2 bucket name (the function also accepts R2_BUCKET).
- R2_ACCESS_KEY_ID — R2 S3 Access Key ID.
- R2_SECRET_ACCESS_KEY — R2 S3 Secret Access Key.
- LECTURENEX_ALLOWED_ORIGINS — optional comma-separated exact app origins; defaults include the production site and local Vite development origins.

The function accepts SUPABASE_ANON_KEY or the default key in SUPABASE_PUBLISHABLE_KEYS supplied by Supabase.

## Bucket CORS

For browser direct uploads and downloads, open the R2 bucket Settings → CORS Policy → Add CORS policy → JSON, then use this policy (remove the localhost origin after local development testing):

```json
[
  {
    "AllowedOrigins": [
      "https://lecturenex.davoniumtech.com",
      "http://localhost:5173"
    ],
    "AllowedMethods": ["PUT", "GET"],
    "AllowedHeaders": ["Content-Type"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

Keep public access and the r2.dev development URL disabled. Browser presigned-URL requests still require a matching CORS policy; the signed URL itself does not bypass browser CORS.

## API actions

All actions are authenticated POST requests to /functions/v1/lecturenex-storage.

- health: verifies the configured private bucket is reachable without returning credentials.
- create-upload: validates filename, MIME type and 25 MiB limit; returns a 5-minute presigned PUT URL and owner-scoped object key.
- confirm-upload: HEAD-verifies the object and inserts the owner's materials metadata row through the caller's RLS-scoped Supabase session. It supports user uploads (source_kind=upload) and user-selected generated exports (source_kind=created_in_app).
- create-download: checks ownership and returns a 3-minute attachment URL.
- delete-material: checks ownership, deletes the R2 object, then deletes its metadata row.

## Safe migration order

1. Deploy and verify the R2 storage function and browser CORS.
2. Integrate upload/download/delete into the Library UI and test with a harmless small file.
3. Test optional PDF and PowerPoint save-to-library after local export; the downloaded file must remain available even if cloud saving fails.
4. Test ownership isolation using a second account.
5. Migrate existing Supabase Storage objects only after enumerating and matching every object to metadata.
6. Compare object counts, sizes and download hashes before changing any production read path.
7. Keep the old private Supabase bucket until the R2 path is proven and a rollback window has passed. Do not delete it as part of the initial cutover.

## Current production inventory at implementation start

The Supabase private bucket lecturnex-private contained zero objects at inspection time. The public.materials table already has storage_bucket and storage_object_path metadata columns and owner-scoped RLS policies. No existing file bytes were found to migrate in that inspection.
