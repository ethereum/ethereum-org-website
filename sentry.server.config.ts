import * as Sentry from "@sentry/nextjs"

import i18nConfig from "./i18n.config.json"

const LOCALES = new Set(i18nConfig.map(({ code }) => code))
const BAD_LOCALE_ERROR =
  /Incorrect locale information provided|Invalid language tag/

const environment = process.env.NEXT_PUBLIC_CONTEXT || "development"

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.01,
  debug: process.env.SENTRY_DEBUG === "true",
  environment,
  enabled: environment === "production",
  initialScope: { tags: { module: "app" } },
  ignoreTransactions: ["proxy"],
  // Scanner URLs like /a.b%0ac/stories/ reach [locale] as the locale and 404 anyway;
  // the same error under a real locale is a bug, so it is kept.
  beforeSend(event) {
    const path = event.contexts?.nextjs?.request_path
    const message = event.exception?.values?.[0]?.value ?? ""
    const locale = typeof path === "string" ? path.split("/")[1] : undefined
    return locale !== undefined &&
      !LOCALES.has(locale) &&
      BAD_LOCALE_ERROR.test(message)
      ? null
      : event
  },
  // Netlify Blobs cache reads and Next.js internals dominate our span quota.
  ignoreSpans: [
    { op: "http.client", name: /netlifyblobs\.com/ },
    { name: "resolve page components" },
    { name: "start response" },
  ],
})
