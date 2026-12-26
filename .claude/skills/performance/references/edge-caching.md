# Edge caching & TTFB

## Established root cause (memorized)

Netlify Edge uses per-node LRU caching; low-traffic entries get evicted regardless of TTL. Edge misses fall to Durable cache in **us-east-1**, which is a 400–600ms round-trip for global users (top traffic: China, US, India). Cloudflare is in the path but does **not** cache HTML because `max-age=0` is set and `CDN-Cache-Control` headers are stripped by Netlify before reaching CF.

## Patterns that work

1. **Daily revalidate + client-side refresh API for volatile widgets** (PR #17815 — gas table). Keep the full page statically cacheable at `revalidate = 86400`; put volatile data in `/api/*` routes that the client calls on mount. Do not bake hourly data into the SSR'd HTML.

2. **Module-level `Map` caches for hot request-path lookups** (PR #17864 — `getTranslatedLocales()`). Cuts per-build repeated filesystem work and fixes inconsistency across concurrent requests.

3. **Cache translation/metadata registries** instead of re-reading from disk per request. Same pattern as `cachedStaticPages`.

4. **Load route code on demand in the Netlify function** (`experimental.preloadEntriesOnStart: false` in `next.config.js`). `@netlify/plugin-nextjs` creates the Next server inside the first request of a cold instance, so Next's default preload of every route is time that visitor waits. Each route then loads on its own first hit.

## DON'T

- Do NOT give a route that reads `public/content` a finite-`revalidate` getter (`createCachedGetter(..., 86400)`). The route becomes ISR, and `public/content` is not in the Netlify server function, so on-demand renders 404. Use a `revalidate: false` getter or add an `outputFileTracingIncludes` entry (SHA `e4d7a342c`, `bd9732ae0`, `e61afdbe2`; `docs/solutions/integration-issues/netlify-isr-404-async-server-components.md`).
- Do NOT add root-layout hooks that read request data (Sentry `getTraceData`, cookies, headers). One dynamic hook in `app/layout.tsx` makes every page dynamic and destroys edge caching (PR #16718 diagnosis).
- Do NOT propose adding `CDN-Cache-Control` headers as a TTFB fix — Netlify strips them (PR #17838 closed).
