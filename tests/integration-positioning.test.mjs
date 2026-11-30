import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { insights } from "../lib/b2b-insights.ts"
import { consultationForGuide } from "../lib/b2b-inquiry.ts"

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8")
const publicFiles = [
  "app/ai-development/ai-app-development/page.tsx",
  "app/ai-development/video-analysis/page.tsx",
  "app/ai-development/image-recognition/page.tsx",
  "app/ai-development/page.tsx",
  "app/cases/ai-sports-trainer/content.tsx",
  "app/page.tsx",
  "lib/b2b-development-insights.ts",
  "lib/b2b-video-analysis-procurement.ts",
]

test("public pages do not turn internal operations records or code into performance claims", () => {
  for (const file of publicFiles) {
    const text = read(file)
    // Do not include confidential literal values even in regression tests.
    // Reject quantified claims about private operations and unapproved target prices.
    assert.doesNotMatch(text, /(?:台帳(?:上の)?完了率|認識精度|指導精度|分析精度|原価削減率)\s*(?:[:：=]|は)?\s*\d+(?:\.\d+)?\s*[%％]|(?:処理時間|応答時間)\s*(?:中央値|P95|95パーセンタイル)\s*[:：=]?\s*\d+(?:\.\d+)?|(?:目標案件単価|社内単価)\s*[:：=]?\s*\d+/i, file)
    assert.doesNotMatch(text, /指導精度|分析精度\d/, file)
    // Claims the strategy explicitly prohibits without separate evidence.
    assert.doesNotMatch(text, /50競技|全競技で高精度|誰でも上達|診断可能|必ず30秒|原価を?\d+％削減|コストを?\d+％削減/, file)
    // The retired standalone review product stays retired.
    assert.doesNotMatch(text, /AI品質・原価改善レビュー/, file)
  }
})

test("API, SDK and white-label are never presented as products already on sale", () => {
  for (const file of ["app/ai-development/ai-app-development/page.tsx", "app/ai-development/video-analysis/page.tsx", "app/cases/ai-sports-trainer/content.tsx"]) {
    const text = read(file)
    assert.match(text, /公開APIやSDKは(販売|提供)していません|APIやSDKは販売していません/, file)
    assert.doesNotMatch(text, /ホワイトラベル(を|で)提供|SDKを提供中|API提供中/, file)
  }
})

test("field-photo reporting is framed as a validation use case, not delivered client work", () => {
  const image = read("app/ai-development/image-recognition/page.tsx")
  const section = image.split('id="field-photos"')[1]?.split("</Section>")[0]
  assert.ok(section, "field photo section exists")
  assert.match(section, /法人での導入実績はなく/)
  assert.match(section, /最終的な判定は担当者/)
})

test("existing-service integration is the primary consultation path from the AI app page and case study", () => {
  const app = read("app/ai-development/ai-app-development/page.tsx")
  const hero = app.split("<SpecialistHero")[1].split("visual={")[0]
  assert.match(hero, /primaryService="ai-improvement"/)
  assert.match(app, /label="既存サービスへのAI機能追加を相談する" service="ai-improvement"/)
  const caseStudy = read("app/cases/ai-sports-trainer/content.tsx")
  for (const anchor of ["architecture", "feedback", "quality", "cost", "operations", "reuse"]) assert.match(caseStudy, new RegExp(`id="${anchor}"`), anchor)
  assert.match(caseStudy, /法人顧客への導入実績ではありません/)
})

test("new commercial guides each own a distinct intent and route to one specialist page", () => {
  const expected = {
    "ai-app-subscription-design": "/ai-development/ai-app-development",
    "image-ai-evaluation-data": "/ai-development/image-recognition",
    "ai-coaching-app-development": "/ai-development/video-analysis",
  }
  const titles = new Set(insights.map((a) => a.title.split("｜")[0]))
  assert.equal(titles.size, insights.length, "no two guides share a main title")
  for (const [slug, path] of Object.entries(expected)) {
    const article = insights.find((a) => a.slug === slug)
    assert.ok(article, slug)
    assert.equal(consultationForGuide(slug).path, path)
    assert.ok(article.relatedResources.some((r) => r.href === path), slug + " links to its specialist page")
    assert.ok(read("app" + path + "/page.tsx").includes(`href="/insights/${slug}"`), path + " links back to " + slug)
  }
})
