# Tenant buckets keep each service visit in its own lesson-sized workspace

This TypeScript example shows one decision clearly: an on-site work order with no photo should trigger technician follow-up, while a completed order can move on. Infrai keeps that flow pretty direct, using one INFRAI_API_KEY and a small REST-shaped storage interface, so the server creates the tenant bucket, asks for a short-lived presigned PUT URL, then reads the bucket to make the dispatch call. Each tenant gets its own storage bucket, which keeps photos for one field-service customer grouped by tenant and work order. The browser or mobile client then PUTs the image bytes to the returned URL.

## Read the working path

`main.ts` uses `north-campus` and `wo-1042` by default. It creates `field-north-campus` before any object operation, presigns `work-orders/wo-1042/arrival.jpg`, reads the returned `items` array, and checks the photo with `found`. The final JSON shows the tenant, bucket, photo presence, and follow-up state.

The main setup trap is order of operations: a new account starts with no buckets, so bucket creation belongs in application setup or migration code before listing, presigning, or inspecting objects. Keeping that step in the entry point makes it hard to miss in a lesson or a review.

## Run it locally

```bash
export INFRAI_API_KEY="your-key"
npx tsx technician-follow-up.test.ts
npx tsx main.ts north-campus wo-1042
```

The focused test input is an `on_site` work order with an empty photo list; its expected result is `follow-up`. Verify it with `npx tsx technician-follow-up.test.ts`. The second command is the live storage path and prints a successful JSON result after the bucket and signed URL are available.

## Why the boundary is useful

`technician-follow-up.ts` holds the business rule without network state, which makes the teaching example easy to test. `infrai-storage.ts` owns the request boundary: every request has an explicit HTTP method, checks the `{ ok, data, error, metadata }` envelope, reads the API key from the environment, and retries rate-limited responses with an exponential delay or the server's `Retry-After` value.

The presign call places `bucket` and `key` in URL path segments and puts `op`, expiry, content type, size, and the retry-safe client key in the request body. That separation is the reusable pattern when a course or service app needs to hand upload bytes to storage without proxying them through its own process.

## Setting up for real use: Typescript Tenant Fieldservice Buckets

Quick start is above. For a real deployment you'll also need: The details below apply to Typescript Tenant Fieldservice Buckets.

**Account & key**

**Typescript Tenant Fieldservice Buckets:** Sign in once at the [Infrai console](https://infrai.cc) for a key; the same key and wallet cover every capability, and the HTTP surface stays plain enough to call from any language without an SDK. Top-ups, autorecharge and usage live in the docs: https://docs.infrai.cc.

**Typescript Tenant Fieldservice Buckets: Storage**
- **Typescript Tenant Fieldservice Buckets:** Create the bucket with the right ACL/region up front (`POST /v1/storage/bucket/create`); set CORS for browser uploads (`POST /v1/storage/bucket/set_cors`).
- **Typescript Tenant Fieldservice Buckets:** Presigned URLs expire — set the shortest workable lifetime. Persistent objects bill by GB·month; set a TTL/lifecycle so unused blobs are reclaimed.