import { precompute } from "flags/next"
import { NextRequest, NextResponse } from "next/server"
import createMiddleware from "next-intl/middleware"

import { routing } from "./src/i18n/routing"
import {
  AB_CODE_SEGMENT,
  encodeABCode,
  FLAG_OVERRIDE_COOKIE_PREFIX,
} from "./src/lib/ab-testing/constants"
import { abTestRoutes, ALLOW_DEBUG_OVERRIDES } from "./src/lib/ab-testing/flags"
import { getActiveExperimentNames } from "./src/lib/ab-testing/matomo-adapter"
import { DEFAULT_LOCALE } from "./src/lib/constants"
import { resolveFilePath, resolvePathRoute } from "./src/lib/utils/redirects"

const handleI18nRouting = createMiddleware(routing)

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Case, deprecated-locale, trailing-slash and legacy-source redirects
  const route = resolvePathRoute(pathname)
  if (route) {
    // Plain URL: a NextURL drops the trailing slash when the request lacked one
    const url = new URL(route.destination, request.url)
    if (!url.search) url.search = request.nextUrl.search
    return NextResponse.redirect(url, route.permanent ? 301 : 302)
  }

  // A/B testing: precompute flag variants and rewrite to the coded route,
  // which serves a statically generated page per variant permutation.
  // Only exact canonical paths match (non-canonical forms were redirected
  // above). Only the default locale is A/B tested:
  // English URLs are unprefixed, so locale-prefixed paths never match.
  // On failure, or with no experiment running, fall through to the real page.
  const routeFlags = abTestRoutes[pathname]
  if (routeFlags?.length) {
    try {
      // Only rewrite while a test is actually running, so the deployed page
      // stays authoritative before launch and after a pause. Debug overrides
      // force a rewrite so variants stay previewable on non-prod deploys.
      const forced =
        ALLOW_DEBUG_OVERRIDES &&
        routeFlags.some((flag) =>
          request.cookies.has(`${FLAG_OVERRIDE_COOKIE_PREFIX}${flag.key}`)
        )

      const running =
        forced ||
        (await getActiveExperimentNames().then((active) =>
          routeFlags.some((flag) => active.has(flag.key))
        ))

      if (running) {
        const code = await precompute(routeFlags)
        const url = request.nextUrl.clone()
        // The coded segment goes *below* the tested path, not above it, so the
        // route's own layouts stay active - a coded page hoisted to the app
        // root loses parallel slots like find-wallet's @modal, which breaks
        // route interception for the variant being tested.
        url.pathname = `/${DEFAULT_LOCALE}${pathname}${AB_CODE_SEGMENT}/${encodeABCode(code)}/`
        return NextResponse.rewrite(url)
      }
    } catch (error) {
      console.error("[proxy] A/B precompute failed:", error)
    }
  }

  if (/\.[^/]*\/?$/.test(pathname)) {
    const destination = resolveFilePath(pathname)
    return destination
      ? NextResponse.rewrite(new URL(destination, request.url))
      : NextResponse.next()
  }

  // Handle i18n routing
  const response = handleI18nRouting(request)

  // Upgrade default-locale strip redirects from 307 to 301 for SEO
  if (response.status === 307) {
    const pathname = request.nextUrl.pathname
    const defaultPrefix = `/${DEFAULT_LOCALE}`
    if (
      pathname === defaultPrefix ||
      pathname.startsWith(`${defaultPrefix}/`)
    ) {
      return new NextResponse(null, { status: 301, headers: response.headers })
    }
  }

  return response
}

// Skip only real files and routes outside [locale]: every other path must pass
// next-intl, or a junk first segment (e.g. /wp-admin/x.php) renders as a locale.
// Folders are matched by file only: /assets/, /reports/ and /videos/ are also pages.
// .md is left to the md-redirects, which run before the proxy.
export const config = {
  matcher: [
    "/((?!(?:api|_next|_vercel|\\.well-known)(?:/|$)|(?:agent-md|assets|audio|code-examples|content|images|manifests|reports|sitemaps|videos)/.*\\.[^/]*$|(?:robots\\.txt|llms\\.txt|sitemap\\.xml|manifest\\.json|world-map\\.json|favicon\\.ico|courses-sw\\.js|fc6bce24ef26bd1222946b181a2d2197\\.txt|security_at_ethereum\\.org\\.asc|developers/docs/llms\\.txt)$|.*\\.md$)[\\s\\S]*)",
  ],
}
