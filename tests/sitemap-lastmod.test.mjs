import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8")

test("sitemap lastmod tracks page changes rather than deployment time", () => {
  const src = read("app/sitemap.ts").replace(/\r\n/g, "\n")
  // A build-time new Date() claims a content change on every deployment.
  assert.doesNotMatch(src, /lastModified:\s*new Date\(\s*\)/)

  const block = src.match(/const lastSignificantUpdate\s*=\s*\{([\s\S]*?)\}\s*as const/)
  assert.ok(block, "explicit editorial update dates should be maintained")
  const dates = Object.fromEntries(
    [...block[1].matchAll(/(\w+):\s*"(\d{4}-\d{2}-\d{2})"/g)].map((m) => [m[1], m[2]])
  )
  assert.deepEqual(dates, {
    home: "2026-11-30",
    businessAutomation: "2026-11-29",
    businessSystems: "2026-11-29",
    sportsDx: "2026-11-12",
    aiDevelopment: "2026-12-01",
    aiAppDevelopment: "2026-12-01",
    aiVideoAnalysis: "2026-12-01",
    aiImageRecognition: "2026-12-01",
    mvpDevelopment: "2026-11-29",
    aiQualityEvaluation: "2026-11-29",
    growthWeb: "2026-11-23",
    caseStudy: "2026-12-01",
    security: "2026-11-12",
    privacy: "2026-11-23",
  })
  const expectedPaths = {
    home: "baseUrl",
    businessAutomation: "`${baseUrl}/services/business-automation`",
    businessSystems: "`${baseUrl}/services/business-systems`",
    sportsDx: "`${baseUrl}/sports-dx`",
    aiDevelopment: "`${baseUrl}/ai-development`",
    aiAppDevelopment: "`${baseUrl}/ai-development/ai-app-development`",
    aiVideoAnalysis: "`${baseUrl}/ai-development/video-analysis`",
    aiImageRecognition: "`${baseUrl}/ai-development/image-recognition`",
    mvpDevelopment: "`${baseUrl}/ai-development/mvp-development`",
    aiQualityEvaluation: "`${baseUrl}/ai-development/ai-quality-evaluation`",
    growthWeb: "`${baseUrl}/services/growth-web`",
    caseStudy: "`${baseUrl}/cases/ai-sports-trainer`",
    security: "`${baseUrl}/security`",
    privacy: "`${baseUrl}/privacy-policy`",
  }
  for (const [key, urlExpression] of Object.entries(expectedPaths)) {
    assert.ok(src.includes(`url: ${urlExpression},\n      lastModified: new Date(lastSignificantUpdate.${key}),`), key)
    assert.ok(Number.isFinite(Date.parse(dates[key])), key)
  }
  assert.doesNotMatch(src, /growthWebDemo|\/services\/growth-web\/demo/)
  assert.match(src, /\.\.\.insights\.map/)
  const guideDates = src.match(/const insightLastSignificantUpdate[^=]*=\s*\{([\s\S]*?)\}/)
  assert.ok(guideDates)
  const guideMap = Object.fromEntries([...guideDates[1].matchAll(/"([a-z-]+)": "(\d{4}-\d{2}-\d{2})"/g)].map(m => [m[1], m[2]]))
  assert.deepEqual(guideMap, Object.fromEntries([
    "ai-development-outsourcing-guide", "ai-poc-process-evaluation",
    "ai-video-analysis-poc-cost",
  ].map(slug => [slug, "2026-11-29"]).concat([
    ["ai-video-analysis-development-request", "2026-12-01"],
    ["excel-systemization-cost", "2026-11-29"],
    ["business-automation-cost", "2026-11-29"],
    ["order-entry-automation", "2026-11-29"],
    ["ai-adoption-cost", "2026-11-29"],
    ["ai-app-development-cost", "2026-11-29"],
    ["image-recognition-ai-development-cost", "2026-11-29"],
    ["mvp-development-cost", "2026-11-29"],
    ["existing-app-ai-integration", "2026-12-01"],
    ["ai-app-running-cost", "2026-11-30"],
    ["mvp-scope-validation", "2026-11-29"],
    ["ai-app-subscription-design", "2026-12-01"],
    ["image-ai-evaluation-data", "2026-12-01"],
    ["ai-coaching-app-development", "2026-11-30"],
    ["ai-build-buy-outsource-comparison", "2026-12-01"],
  ])))
  assert.match(src, /lastModified: insightLastSignificantUpdate\[slug\]/)
})

test("sitemap remains canonical and is referenced by robots", () => {
  const src = read("app/sitemap.ts")
  assert.match(src, /const baseUrl = "https:\/\/cyberknock\.jp"/)
  assert.match(read("app/robots.ts"), /https:\/\/cyberknock\.jp\/sitemap\.xml/)
})
