import test from "node:test"
import assert from "node:assert/strict"
import { insights, findInsight } from "../lib/b2b-insights.ts"
import { pageCategory, trackEvent } from "../lib/analytics.ts"

test("B2B insight pages have unique, substantive, decision-focused content", () => {
  assert.equal(insights.length, 18)
  assert.deepEqual(insights.map(article => article.slug), [
    "ai-development-outsourcing-guide",
    "ai-poc-process-evaluation",
    "ai-video-analysis-poc-cost",
    "ai-video-analysis-development-request",
    "ai-app-development-cost",
    "image-recognition-ai-development-cost",
    "mvp-development-cost",
    "existing-app-ai-integration",
    "ai-app-running-cost",
    "mvp-scope-validation",
    "ai-app-subscription-design",
    "image-ai-evaluation-data",
    "ai-coaching-app-development",
    "ai-build-buy-outsource-comparison",
    "excel-systemization-cost",
    "business-automation-cost",
    "order-entry-automation",
    "ai-adoption-cost",
  ])
  assert.equal(new Set(insights.map(item => item.slug)).size, 18)
  const developmentSlugs = ["ai-app-development-cost", "image-recognition-ai-development-cost", "mvp-development-cost", "existing-app-ai-integration", "ai-app-running-cost", "mvp-scope-validation", "ai-app-subscription-design", "image-ai-evaluation-data", "ai-coaching-app-development", "ai-build-buy-outsource-comparison"]
  for (const article of insights) {
    assert.ok(article.title.length >= 12 && article.title.length <= 60)
    assert.ok(article.description.length >= 50 && article.description.length <= 160)
    assert.ok(article.sections.length >= 4)
    assert.ok(article.faqs.length >= 3)
    assert.ok(article.summary.length >= 3)
    assert.ok(article.relatedResources.length >= 2)
    assert.ok(article.sections.every(section => section.paragraphs.length > 0))
    const characters = [article.lead, ...article.sections.flatMap(x => x.paragraphs), ...article.sections.flatMap(x => x.bullets ?? []), ...article.sections.flatMap(x => x.table ? x.table.rows.flat() : []), ...article.faqs.map(x => x.answer)].join("").length
    assert.ok(characters >= 1250, article.slug + " has too little evidence-driven guidance: " + characters)
    if (["ai-development-outsourcing-guide","ai-poc-process-evaluation","ai-video-analysis-poc-cost","ai-video-analysis-development-request"].includes(article.slug)) {
      assert.ok(article.relatedResources.some(x => x.href === '/cases/ai-sports-trainer'))
      assert.ok(article.relatedResources.some(x => x.href === '/ai-development'))
    } else if (developmentSlugs.includes(article.slug)) {
      assert.ok(article.relatedResources.some(x => x.href.startsWith('/ai-development')))
    } else assert.ok(article.relatedResources.some(x => x.href.startsWith('/services/business-')))
    assert.ok(article.relatedResources.every(x => !x.href.includes('/soccer-player-tracking') && !x.href.includes('/kyudo-motion-analysis')))
    assert.equal(findInsight(article.slug), article)
  }
  assert.equal(findInsight("nonexistent"), undefined)
})

test("new article pages are tracked by fixed GA4-safe URL mapping", () => {
  const cases = [
    ["/insights", "insights", "https://cyberknock.jp/insights"],
    ["/insights/ai-video-analysis-poc-cost", "insight_cost", "https://cyberknock.jp/insights/ai-video-analysis-poc-cost"],
    ["/insights/ai-poc-process-evaluation", "insight_poc", "https://cyberknock.jp/insights/ai-poc-process-evaluation"],
    ["/insights/ai-development-outsourcing-guide", "insight_outsourcing", "https://cyberknock.jp/insights/ai-development-outsourcing-guide"],
    ["/insights/ai-video-analysis-development-request", "insight_video_request", "https://cyberknock.jp/insights/ai-video-analysis-development-request"],
    ["/insights/excel-systemization-cost", "insight_excel_system", "https://cyberknock.jp/insights/excel-systemization-cost"],
    ["/insights/business-automation-cost", "insight_automation_cost", "https://cyberknock.jp/insights/business-automation-cost"],
    ["/insights/order-entry-automation", "insight_order_entry", "https://cyberknock.jp/insights/order-entry-automation"],
    ["/insights/ai-adoption-cost", "insight_ai_adoption", "https://cyberknock.jp/insights/ai-adoption-cost"],
    ["/insights/ai-app-development-cost", "insight_ai_app_cost", "https://cyberknock.jp/insights/ai-app-development-cost"],
    ["/insights/image-recognition-ai-development-cost", "insight_image_ai_cost", "https://cyberknock.jp/insights/image-recognition-ai-development-cost"],
    ["/insights/mvp-development-cost", "insight_mvp_cost", "https://cyberknock.jp/insights/mvp-development-cost"],
    ["/insights/existing-app-ai-integration", "insight_ai_integration", "https://cyberknock.jp/insights/existing-app-ai-integration"],
    ["/insights/ai-app-running-cost", "insight_ai_running_cost", "https://cyberknock.jp/insights/ai-app-running-cost"],
    ["/insights/mvp-scope-validation", "insight_mvp_scope", "https://cyberknock.jp/insights/mvp-scope-validation"],
    ["/insights/ai-app-subscription-design", "insight_ai_subscription", "https://cyberknock.jp/insights/ai-app-subscription-design"],
    ["/insights/image-ai-evaluation-data", "insight_image_ai_evaluation", "https://cyberknock.jp/insights/image-ai-evaluation-data"],
    ["/insights/ai-coaching-app-development", "insight_ai_coaching", "https://cyberknock.jp/insights/ai-coaching-app-development"],
    ["/insights/ai-build-buy-outsource-comparison", "insight_ai_build_buy", "https://cyberknock.jp/insights/ai-build-buy-outsource-comparison"],
  ]
  for (const [path, category, canonical] of cases) {
    assert.equal(pageCategory(path + "?name=private&email=qa@example.com"), category)
    const calls = []
    global.window = { location: new URL("https://cyberknock.jp" + path + "?name=private&email=qa@example.com"), gtag: (...args) => calls.push(args) }
    try {
      trackEvent("page_view")
      assert.equal(calls.length, 1)
      assert.equal(calls[0][2].page, category)
      assert.equal(calls[0][2].page_location, canonical)
      assert.equal(calls[0][2].page_referrer, "")
      assert.ok(!JSON.stringify(calls).includes("qa@example.com"))
    } finally { delete global.window }
  }
})
