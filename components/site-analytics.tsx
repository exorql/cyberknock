"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import {
  analyticsEvents,
  buildSafePageLocation,
  destinationPageForHref,
  initializeGtagDataLayer,
  isProductionAnalyticsHost,
  pageCategory,
  safeExternalReferrer,
  trackEvent,
  type AnalyticsEvent,
} from "@/lib/analytics"

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void
  dataLayer?: unknown[]
  __cyberknockGa4Bootstrapped?: boolean
}

const CANONICAL_ORIGIN = "https://cyberknock.jp"

/**
 * Optional GA4 setup. Measurement ID comes from deployment settings, never from
 * a placeholder or a hard-coded account value. With no ID, no script is loaded.
 * A pre-existing gtag integration remains responsible for its own page views.
 */
function ensureSiteGa4(initialPath: string): boolean {
  const id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID
  if (!id || !/^G-[A-Z0-9]{6,15}$/.test(id)) return false
  // Cloudflare previews are production builds; only the live site may load production GA4.
  if (process.env.NODE_ENV !== "production" || !isProductionAnalyticsHost(window.location.hostname)) return false
  const analyticsWindow = window as AnalyticsWindow
  if (analyticsWindow.__cyberknockGa4Bootstrapped) return true
  if (typeof analyticsWindow.gtag === "function") return false

  const gtag = initializeGtagDataLayer(analyticsWindow)
  analyticsWindow.__cyberknockGa4Bootstrapped = true
  const page = pageCategory(initialPath)
  const rawSearch = typeof window.location.search === "string" ? window.location.search : ""
  const rawReferrer = typeof document !== "undefined" && typeof document.referrer === "string" ? document.referrer : ""
  gtag("js", new Date())
  gtag("config", id, {
    send_page_view: false,
    page_location: buildSafePageLocation(page, rawSearch, true) || `${CANONICAL_ORIGIN}/`,
    page_referrer: safeExternalReferrer(rawReferrer),
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
  const script = document.createElement("script")
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  script.dataset.cyberknockGa4 = "true"
  document.head.appendChild(script)
  return true
}

/** Events use only fixed, non-identifying page and source categories. */
export function SiteAnalytics() {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    const currentPath = pathname || "/"
    if (lastPath.current === currentPath) return
    const isInitialNavigation = lastPath.current === null
    lastPath.current = currentPath

    if (ensureSiteGa4(currentPath)) {
      trackEvent("page_view", {}, isInitialNavigation ? { includeAttribution: true } : undefined)
    }
    if (["case_study"].includes(pageCategory(currentPath))) {
      trackEvent("case_study_view")
    }
  }, [pathname])

  useEffect(() => {
    function click(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-track]") : null
      const name = target?.dataset.track
      if (!target || !name || !analyticsEvents.includes(name as AnalyticsEvent)) return
      const link = target.closest<HTMLAnchorElement>("a[href]")
      trackEvent(name as AnalyticsEvent, {
        location: target.dataset.location,
        service: target.dataset.service,
        store: target.dataset.store,
        guide: target.dataset.guide,
        video_id: target.dataset.videoId,
        video_duration: target.dataset.videoDuration,
        placement: target.dataset.placement,
        destination_page: link ? destinationPageForHref(link.href, window.location.origin) : undefined,
      })
    }
    document.addEventListener("click", click)
    return () => document.removeEventListener("click", click)
  }, [])
  return null
}
