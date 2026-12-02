/** Only fixed vocabulary can leave the page. Never add contact fields or raw URLs. */
export const analyticsEvents = [
  "page_view",
  "cta_click",
  "case_study_click",
  "case_study_view",
  "demo_click",
  "insight_click",
  "store_click",
  "contact_form_start",
  "contact_form_submit",
  "contact_form_success",
  "contact_form_error",
  "contact_form_abandon",
  "b2b_demo_video_start",
  "b2b_demo_video_50",
  "b2b_demo_video_complete",
  "b2b_demo_contact_click",
  "lp_hero_cta_click",
  "lp_demo_cta_click",
  "lp_roi_calculator_change",
  "lp_faq_toggle",
  "service_inquiry_start",
  "service_inquiry_submit",
  "service_inquiry_error",
  "demo_view",
  "demo_hero_cta_click",
  "demo_sticky_cta_click",
  "demo_schedule_filter",
  "demo_class_select",
  "demo_pricing_toggle",
  "demo_faq_toggle",
  "trial_form_start",
  "trial_form_submit",
  "trial_form_error",
  "demo_inspector_toggle",
] as const
export type AnalyticsEvent = (typeof analyticsEvents)[number]

/** The only first-party B2B demo video whose events may be measured. */
export const b2bDemoVideo = { id: "cyberknock_b2b_ai_demo_25s", durationSeconds: 25, placement: "ai_development_proof" } as const

const allowedValues: Record<string, readonly string[]> = {
  location: [
    "header", "hero", "inquiry", "method", "services", "case_study", "process", "profile",
    "footer", "sports_dx", "security", "contact", "case", "faq", "mobile_nav", "content",
    "ai_development", "demo_video", "demo_footer", "pricing",
    "growth_web_hero", "growth_web_comparison", "growth_web_simulator",
    "growth_web_demo_bridge", "growth_web_pricing", "growth_web_demo_hero",
    "growth_web_demo_sticky", "growth_web_sticky", "unknown",
  ],
  service: ["business-automation", "business-systems", "sports-ai", "product", "ai-improvement", "advisory", "sports-dx", "growth-web", "other"],
  store: ["app_store", "google_play"],
  guide: [
    "overview", "ai-development-outsourcing-guide", "ai-poc-process-evaluation", "ai-video-analysis-poc-cost", "ai-video-analysis-development-request", "excel-systemization-cost", "business-automation-cost", "order-entry-automation", "ai-adoption-cost",
    "ai-app-development-cost", "image-recognition-ai-development-cost", "mvp-development-cost", "existing-app-ai-integration", "ai-app-running-cost", "mvp-scope-validation",
    "ai-app-subscription-design", "image-ai-evaluation-data", "ai-coaching-app-development",
    "ai-build-buy-outsource-comparison",
  ],
  source: [
    "home", "business_automation", "business_systems", "sports_dx", "case_study", "security", "privacy", "ai_development", "growth_web",
    "ai_app_development", "ai_video_analysis", "ai_image_recognition", "mvp_development", "other",
  ],
  page: [
    "home", "business_automation", "business_systems", "sports_dx", "case_study", "security", "privacy", "ai_development",
    "insights", "insight_cost", "insight_poc", "insight_outsourcing", "insight_video_request", "insight_excel_system", "insight_automation_cost", "insight_order_entry", "insight_ai_adoption",
    "ai_demo", "ai_quality_evaluation", "growth_web", "growth_web_demo",
    "ai_app_development", "ai_video_analysis", "ai_image_recognition", "mvp_development",
    "insight_ai_app_cost", "insight_image_ai_cost", "insight_mvp_cost", "insight_ai_integration", "insight_ai_running_cost", "insight_mvp_scope",
    "insight_ai_subscription", "insight_image_ai_evaluation", "insight_ai_coaching",
    "insight_ai_build_buy",
    "other",
  ],
  error_type: ["validation", "network", "server", "timeout", "rate_limit", "configuration", "unknown"],
  video_id: [b2bDemoVideo.id],
  video_duration: [String(b2bDemoVideo.durationSeconds)],
  placement: [b2bDemoVideo.placement],
  demo_video: ["started"],
  // Growth Web strictly allowlisted funnel parameters (zero PII possible)
  cta_label: [
    "hero_free_site_audit", "comparison_to_simulator", "comparison_to_audit",
    "simulator_to_free_audit", "pricing_free_site_audit", "subnav_free_audit",
    "hero_demo", "demo_bridge", "pricing_demo", "subnav_demo",
  ],
  section: ["hero", "demo_bridge", "pricing", "subnav"],
  destination: ["#contact", "#simulator", "#schedule", "#trial-form"],
  form_id: ["growth_web_inquiry", "growth_web_demo_trial"],
  inquiry_type: ["free_site_audit", "pilot_partner", "demo_walkthrough", "other"],
  delivery_mode: ["live", "local_dry_run"],
  viability_status: ["favorable", "caution", "unviable"],
  payback_band: ["within_6m", "7_to_9m", "10_to_12m", "over_12m"],
  question_id: [
    "why-no-fake-cases", "difference-from-low-cost-updates", "photos-and-materials",
    "existing-booking-tools", "contract-and-ownership", "consultation-flow",
    "demo-faq-beginner", "demo-faq-parent-duty", "demo-faq-rain",
    "demo-faq-items", "demo-faq-demo-notice",
  ],
  expanded: ["true", "false"],
  open: ["true", "false"],
  is_demo: ["true", "false"],
  school_type: ["junior_soccer_and_movement"],
  grade_filter: ["all", "preschool_senior", "grade_1_2", "grade_3", "grade_4", "grade_3_4", "grade_5_6"],
  campus_filter: ["all", "futako_turf", "yoga_gym"],
  day_filter: ["all", "tue", "wed", "thu", "fri", "sat", "multiple"],
  class_id: ["kids-movement-tue", "u9-soccer-wed", "indoor-agility-thu", "u12-game-sense-fri", "weekend-family-sat"],
  preselected_class: ["kids-movement-tue", "u9-soccer-wed", "indoor-agility-thu", "u12-game-sense-fri", "weekend-family-sat"],
  grade: ["preschool_senior", "grade_1_2", "grade_3", "grade_4", "grade_3_4", "grade_5_6"],
  discount_mode: ["standard", "sibling_second_child"],
  action: ["jump_schedule", "jump_trial_form", "school_header", "hero_primary", "hero_schedule", "schedule_consult_card"],
  result_count: ["0", "1", "2", "3", "4", "5"],
}

const siteOrigin = "https://cyberknock.jp"
const allowedUtmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const
// Fixed operator and technical-article link vocabulary; never raw campaign text.
const allowedUtmValues: Record<(typeof allowedUtmKeys)[number], readonly string[]> = {
  utm_source: ["ai_sportstrainer", "choleste_coach", "zenn", "qiita"],
  utm_medium: ["referral"],
  utm_campaign: ["operator_credit", "technical_202612"],
  utm_content: ["observability", "quota_ledger", "pose_feedback"],
}
const publicHostPattern = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/
const disallowedReferrerSuffixes = [".cyberknock.jp", ".pages.dev", ".localhost", ".local", ".internal", ".invalid", ".test", ".example"]

/** Preview deployments must not initialize the production GA4 property. */
export function isProductionAnalyticsHost(hostname: string): boolean {
  return hostname === "cyberknock.jp" || hostname === "www.cyberknock.jp"
}

/**
 * Returns only the stripped origin (with trailing slash) for public external HTTP/HTTPS referrers.
 * Internal hosts, preview hostnames, IP literals, ports, credentials, paths, and queries are rejected.
 */
export function safeExternalReferrer(rawReferrer?: string | null): string {
  if (typeof rawReferrer !== "string") return ""
  const trimmed = rawReferrer.trim()
  if (!trimmed || trimmed.length > 2048) return ""
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return ""
    if (parsed.username || parsed.password || parsed.port) return ""
    const host = parsed.hostname.toLowerCase().replace(/\.$/, "")
    if (!host || host === "cyberknock.jp" || host === "localhost" || host === "pages.dev") return ""
    if (disallowedReferrerSuffixes.some((suffix) => host.endsWith(suffix))) return ""
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.includes(":")) return ""
    if (!publicHostPattern.test(host)) return ""
    return `${parsed.protocol}//${host}/`
  } catch {
    return ""
  }
}

function isSafeUtmValue(key: (typeof allowedUtmKeys)[number], rawValue: string): string | null {
  return allowedUtmValues[key].includes(rawValue) ? rawValue : null
}

/**
 * Validates both UTM parameter keys and values against a fixed campaign value allowlist
 * so raw search terms, emails, phone numbers, names, or IDs can never reach GA4.
 */
export function sanitizeUtmQuery(rawSearch?: string | null): string {
  if (typeof rawSearch !== "string") return ""
  const trimmed = rawSearch.trim().replace(/^\?/, "")
  if (!trimmed || trimmed.length > 512) return ""
  const params = new URLSearchParams(trimmed)
  const clean = new URLSearchParams()
  for (const key of allowedUtmKeys) {
    const values = params.getAll(key)
    if (values.length !== 1) continue
    const safeVal = isSafeUtmValue(key, values[0])
    if (safeVal) clean.set(key, safeVal)
  }
  const serialized = clean.toString()
  return serialized ? `?${serialized}` : ""
}

export function buildSafePageLocation(
  page: string,
  rawSearch?: string | null,
  includeUtm = false,
): string {
  const safePath = Object.hasOwn(safePagePaths, page) ? safePagePaths[page] : "/"
  const query = includeUtm ? sanitizeUtmQuery(rawSearch) : ""
  return `${siteOrigin}${safePath}${query}`
}
const safePagePaths: Record<string, string> = {
  home: "/",
  sports_dx: "/sports-dx",
  case_study: "/cases/ai-sports-trainer",
  security: "/security",
  privacy: "/privacy-policy",
  ai_development: "/ai-development",
  ai_quality_evaluation: "/ai-development/ai-quality-evaluation",
  ai_app_development: "/ai-development/ai-app-development",
  ai_video_analysis: "/ai-development/video-analysis",
  ai_image_recognition: "/ai-development/image-recognition",
  mvp_development: "/ai-development/mvp-development",
  insights: "/insights",
  insight_cost: "/insights/ai-video-analysis-poc-cost",
  insight_poc: "/insights/ai-poc-process-evaluation",
  insight_outsourcing: "/insights/ai-development-outsourcing-guide",
  insight_video_request: "/insights/ai-video-analysis-development-request",
  insight_excel_system: "/insights/excel-systemization-cost",
  insight_automation_cost: "/insights/business-automation-cost",
  insight_order_entry: "/insights/order-entry-automation",
  insight_ai_adoption: "/insights/ai-adoption-cost",
  insight_ai_app_cost: "/insights/ai-app-development-cost",
  insight_image_ai_cost: "/insights/image-recognition-ai-development-cost",
  insight_mvp_cost: "/insights/mvp-development-cost",
  insight_ai_integration: "/insights/existing-app-ai-integration",
  insight_ai_running_cost: "/insights/ai-app-running-cost",
  insight_mvp_scope: "/insights/mvp-scope-validation",
  insight_ai_subscription: "/insights/ai-app-subscription-design",
  insight_image_ai_evaluation: "/insights/image-ai-evaluation-data",
  insight_ai_coaching: "/insights/ai-coaching-app-development",
  insight_ai_build_buy: "/insights/ai-build-buy-outsource-comparison",
  ai_demo: "/demos/ai-sports-trainer",
  business_automation: "/services/business-automation",
  business_systems: "/services/business-systems",
  growth_web: "/services/growth-web",
  growth_web_demo: "/services/growth-web/demo",
  other: "/",
}

const videoParams = ["video_id", "video_duration", "placement"] as const
const demoSegmentedEvents: readonly AnalyticsEvent[] = ["contact_form_start", "contact_form_submit", "contact_form_success"]
let demoVideoStarted = false

/**
 * Records, in memory only, that the visitor started the B2B demo video in this page session.
 * Nothing is persisted; a reload resets it. Contact events then carry demo_video=started so
 * inquiries can be segmented by demo engagement without creating a second conversion event.
 */
export function markDemoVideoStarted(): void { demoVideoStarted = true }

export function pageCategory(path: string): string {
  const cleanPath = path.split(/[?#]/)[0].replace(/\/$/, "")
  const pages: Record<string, string> = {
    "": "home", "/sports-dx": "sports_dx", "/cases/ai-sports-trainer": "case_study",
    "/security": "security", "/privacy-policy": "privacy", "/ai-development": "ai_development",
    "/ai-development/ai-quality-evaluation": "ai_quality_evaluation",
    "/ai-development/ai-app-development": "ai_app_development",
    "/ai-development/video-analysis": "ai_video_analysis",
    "/ai-development/image-recognition": "ai_image_recognition",
    "/ai-development/mvp-development": "mvp_development",
    "/insights": "insights", "/insights/ai-video-analysis-poc-cost": "insight_cost",
    "/insights/ai-poc-process-evaluation": "insight_poc",
    "/insights/ai-development-outsourcing-guide": "insight_outsourcing",
    "/insights/ai-video-analysis-development-request": "insight_video_request",
    "/insights/excel-systemization-cost": "insight_excel_system",
    "/insights/business-automation-cost": "insight_automation_cost",
    "/insights/order-entry-automation": "insight_order_entry",
    "/insights/ai-adoption-cost": "insight_ai_adoption",
    "/insights/ai-app-development-cost": "insight_ai_app_cost",
    "/insights/image-recognition-ai-development-cost": "insight_image_ai_cost",
    "/insights/mvp-development-cost": "insight_mvp_cost",
    "/insights/existing-app-ai-integration": "insight_ai_integration",
    "/insights/ai-app-running-cost": "insight_ai_running_cost",
    "/insights/mvp-scope-validation": "insight_mvp_scope",
    "/insights/ai-app-subscription-design": "insight_ai_subscription",
    "/insights/image-ai-evaluation-data": "insight_image_ai_evaluation",
    "/insights/ai-coaching-app-development": "insight_ai_coaching",
    "/insights/ai-build-buy-outsource-comparison": "insight_ai_build_buy",
    "/demos/ai-sports-trainer": "ai_demo",
    "/services/business-automation": "business_automation",
    "/services/business-systems": "business_systems",
    "/services/growth-web": "growth_web",
    "/services/growth-web/demo": "growth_web_demo",
  }
  const aliases: Record<string, string> = {
    "sports-dx": "sports_dx",
    "case-study": "case_study",
    "privacy-policy": "privacy",
    "ai-development": "ai_development",
    "growth-web": "growth_web",
  }
  return (Object.hasOwn(pages, cleanPath) ? pages[cleanPath] : undefined) || (Object.hasOwn(aliases, cleanPath) ? aliases[cleanPath] : undefined) || (allowedValues.page.includes(cleanPath) ? cleanPath : "other")
}

export function safeAnalyticsParams(params: Record<string, unknown> = {}): Record<string, string> {
  const safe: Record<string, string> = {}
  for (const [key, values] of Object.entries(allowedValues)) {
    if (typeof params[key] === "string" && values.includes(params[key])) safe[key] = params[key]
  }
  if (typeof params.destination_page === "string" && allowedValues.page.includes(params.destination_page)) {
    safe.destination_page = params.destination_page
  }
  return safe
}

/** Measure a known internal destination without sending link text, a URL or its query. */
export function destinationPageForHref(href: string, origin: string): string | undefined {
  if (href.length > 2048) return undefined
  try {
    const destination = new URL(href, origin)
    if (destination.origin !== new URL(origin).origin || destination.username || destination.password) return undefined
    const page = pageCategory(destination.pathname)
    return page === "other" ? undefined : page
  } catch { return undefined }
}

type GtagQueueWindow = {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

/**
 * The Google tag processes IArguments objects, not arrays.
 * Keep the standard gtag.js queue shape so config and manual page_view reach GA4.
 */
export function initializeGtagDataLayer(target: GtagQueueWindow): (...args: unknown[]) => void {
  target.dataLayer ??= []
  target.gtag = function (..._args: unknown[]) {
    target.dataLayer?.push(arguments)
  }
  return target.gtag
}

export type TrackEventOptions = {
  includeAttribution?: boolean
}

export function trackEvent(
  event: AnalyticsEvent,
  params: Record<string, unknown> = {},
  options: TrackEventOptions = {},
): void {
  if (typeof window === "undefined" || !analyticsEvents.includes(event)) return
  const analyticsWindow = window as Window & { gtag?: (...args: unknown[]) => void }
  if (typeof analyticsWindow.gtag !== "function") return
  try {
    const page = pageCategory(window.location.pathname)
    const isDemoEvent = event.startsWith("b2b_demo_")
    const includeAttribution = event === "page_view" && options.includeAttribution === true
    const rawSearch = typeof window.location?.search === "string" ? window.location.search : ""
    const rawReferrer = typeof document !== "undefined" && typeof document.referrer === "string" ? document.referrer : ""
    const input: Record<string, unknown> = { ...params, page }
    // Video identifiers belong only to demo events; engagement flags come only from this module.
    delete input.demo_video
    if (!isDemoEvent) for (const key of videoParams) delete input[key]
    if (demoVideoStarted && demoSegmentedEvents.includes(event)) input.demo_video = "started"
    analyticsWindow.gtag("event", event, {
      ...safeAnalyticsParams(input),
      // Canonical path from the fixed page category, never from the raw URL.
      ...(isDemoEvent ? { page_path: safePagePaths[page] } : {}),
      page_location: buildSafePageLocation(page, rawSearch, includeAttribution),
      page_referrer: includeAttribution ? safeExternalReferrer(rawReferrer) : "",
    })
  } catch { /* Optional measurement must never interrupt a lead submission. */ }
}
