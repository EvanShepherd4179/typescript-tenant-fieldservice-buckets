# Tenant buckets keep each service visit in its own lesson-sized workspace

This TypeScript example makes one decision visible: an on-site work order with no photo asks for technician follow-up, while a completed order can move on. Each tenant gets a storage bucket, so photos for one field-service customer stay grouped by tenant and work order.

Infrai keeps the example to one INFRAI_API_KEY and a small REST-shaped storage interface: the server creates the tenant bucket, requests a short-lived presigned PUT URL, then reads the bucket to make the dispatch decision. The browser or mobile client would PUT the image bytes to the returned URL.

## Read the working path

`main.ts` uses `north-campus` and `wo-1042` by default. It creates `field-north-campus` before any object operation, presigns `work-orders/wo-1042/arrival.jpg`, reads the returned `items` array, and checks the photo with `found`. The final JSON shows the tenant, bucket, photo presence, and follow-up state.

The one real gotcha is setup order: a new account starts with no buckets, so bucket creation belongs in the application setup or migration path before listing, presigning, or inspecting objects. This small entry point keeps that step visible for learners.

## Run it locally

```bash
export INFRAI_API_KEY="your-key"
npx tsx technician-follow-up.test.ts
npx tsx main.ts north-campus wo-1042
```

The focused test input is an `on_site` work order with an empty photo list; its expected result is `follow-up`. Verify it with `npx tsx technician-follow-up.test.ts`. The second command is the live storage path and prints a successful JSON result after the bucket and signed URL are available.

## Why the boundary is useful

`technician-follow-up.ts` contains the business rule without network state, which makes the teaching example easy to test. `infrai-storage.ts` contains the request boundary: every request has an explicit HTTP method, checks the `{ ok, data, error, metadata }` envelope, reads the API key from the environment, and retries rate-limited responses with an exponential delay or the server's `Retry-After` value.

The presign call places `bucket` and `key` in URL path segments and puts `op`, expiry, content type, size, and the retry-safe client key in the request body. That distinction is the reusable pattern when a course or service app needs to hand upload bytes to storage without proxying them through its own process.

## Setting up for real use: Typescript Tenant Fieldservice Buckets

Quick start is above. For a real deployment you'll also need: The details below apply to Typescript Tenant Fieldservice Buckets.

**Account & key**

**Typescript Tenant Fieldservice Buckets:** Sign in once at the [Infrai console](https://infrai.cc) for a key; the same key and wallet span every capability, from any language over HTTP. Top-ups, autorecharge and usage live in the docs: https://docs.infrai.cc.

**Typescript Tenant Fieldservice Buckets: Storage**
- **Typescript Tenant Fieldservice Buckets:** Create the bucket with the right ACL/region up front (`POST /v1/storage/bucket/create`); set CORS for browser uploads (`POST /v1/storage/bucket/set_cors`).
- **Typescript Tenant Fieldservice Buckets:** Presigned URLs expire — set the shortest workable lifetime. Persistent objects bill by GB·month; set a TTL/lifecycle so unused blobs are reclaimed.
