import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { findInsight, insights } from "../lib/b2b-insights.ts"

const revisedSlugs = [
  "existing-app-ai-integration",
  "ai-video-analysis-development-request",
  "image-ai-evaluation-data",
  "ai-app-subscription-design",
  "ai-build-buy-outsource-comparison",
]

test("procurement guides have readable figure alternatives and clearly labelled examples", () => {
  const figures = insights.flatMap(article => article.sections.flatMap(section => section.figure ? [{ article, figure: section.figure }] : []))
  assert.equal(figures.length, revisedSlugs.length)
  for (const slug of revisedSlugs) {
    const article = findInsight(slug)
    assert.ok(article, slug)
    assert.equal(article.updatedAt, "2026-12-01")
    assert.equal(article.sections.filter(section => section.figure).length, 1, slug)
  }
  for (const { article, figure } of figures) {
    assert.ok(figure.alt.length >= 20, article.slug)
    assert.match(figure.caption, /設計例|架空|比較/)
    for (const asset of [figure, figure.mobile]) {
      assert.match(asset.src, /^\/images\/insights\/[a-z0-9-]+\.svg$/)
      const svg = readFileSync(new URL("../public" + asset.src, import.meta.url), "utf8")
      assert.ok(asset.width > 0 && asset.height > 0)
      assert.ok(svg.includes(`viewBox="0 0 ${asset.width} ${asset.height}"`), asset.src)
      assert.match(svg, /<title>[^<]+<\/title>/)
      assert.match(svg, /<desc>[^<]+<\/desc>/)
      assert.doesNotMatch(svg, /<script|<foreignObject|https?:\/\/[^"\s]*\.(?:js|png|jpe?g)/i)
    }
  }
})

test("the comparison guide is linked from the integration decision and preserves separate advisory scope", () => {
  const integration = findInsight("existing-app-ai-integration")
  const comparison = findInsight("ai-build-buy-outsource-comparison")
  assert.ok(integration.sections.some(section => section.link?.href === "/insights/ai-build-buy-outsource-comparison"))
  assert.ok(comparison.relatedResources.some(resource => resource.href === "/ai-development?service=advisory#contact"))
  assert.ok(comparison.sections.some(section => section.link?.href === "/ai-development/ai-app-development?service=ai-improvement&guide=ai-build-buy-outsource-comparison#contact"))
})
