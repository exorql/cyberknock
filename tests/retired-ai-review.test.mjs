import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8")
test("retired standalone quality review is not advertised in any acquisition page", () => {
  for (const p of ["app/page.tsx", "app/ai-development/page.tsx", "app/ai-development/ai-quality-evaluation/page.tsx", "app/ai-development/ai-app-development/page.tsx", "app/ai-development/video-analysis/page.tsx", "app/ai-development/image-recognition/page.tsx", "app/ai-development/mvp-development/page.tsx", "components/development/specialist-lp.tsx", "lib/ai-development-pricing.ts", "app/cases/ai-sports-trainer/content.tsx", "app/insights/[slug]/page.tsx", "lib/b2b-insights.ts", "lib/b2b-development-insights.ts", "lib/site.ts"]) {
    assert.doesNotMatch(read(p), /AI品質・原価改善レビュー|月額20万円|単月20万円|標準の月次レビュー|2つの標準商品/, p)
  }
  // The only fixed-price offer is the image/video practicality assessment, defined once and shared.
  const pricing = read("lib/ai-development-pricing.ts")
  const offer = pricing.match(/export const practicalityAssessment = \{([\s\S]*?)\} as const/)?.[1]
  assert.ok(offer)
  assert.equal((offer.match(/name: "/g) || []).length, 1)
  assert.match(offer, /画像・動画AI実用性判定/)
  assert.match(offer, /price: "60万円"/)
  assert.doesNotMatch(read("app/ai-development/page.tsx"), /const standardOffers = \[/)
  const guide = read("app/ai-development/ai-quality-evaluation/page.tsx")
  assert.match(guide, /"@type": "WebPage"/)
  assert.doesNotMatch(guide, /"@type": "(Service|Offer|UnitPriceSpecification)"/)
  assert.match(guide, /評価のみの月額サービスは提供していません/)
  assert.match(guide, /canonical: path/)
})
test("implementation-only consultation context remains compatible across form, API and analytics", () => {
  for (const p of ["components/contact-form.tsx", "functions/contact.js"]) {
    assert.match(read(p), /"ai-improvement"[^\n]*"AI機能の追加・改修"/)
  }
  assert.match(read("lib/analytics.ts"), /"ai-improvement"/)
  assert.match(read("lib/b2b-inquiry.ts"), /追加・改修したいAI機能/)
})
