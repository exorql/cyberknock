import test from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { specialistPageIds, specialistPages, specialistContactHref, specialistJsonLd, specialistMetadata } from "../lib/ai-development-pages.ts"
import { developmentStages, mvpPlan, practicalityAssessment } from "../lib/ai-development-pricing.ts"
import { pageCategory, safeAnalyticsParams, trackEvent } from "../lib/analytics.ts"
import { guideConsultations, guideFromContactSearch, guideSources, inquiryMessageHint, consultationForGuide } from "../lib/b2b-inquiry.ts"
import { insights } from "../lib/b2b-insights.ts"

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8")
const functionSource = read("functions/contact.js")
const { validateContact, buildSlackPayload, handleContact } = await import("data:text/javascript;base64," + Buffer.from(functionSource).toString("base64"))
const base = { name: "QA", email: "synthetic@example.test", company: "", message: "synthetic only", budget: "", service: "", privacy: true, website: "" }

const expected = {
  "ai-app-development": { path: "/ai-development/ai-app-development", source: "ai_app_development", service: "product", h1: "AIアプリ開発" },
  "video-analysis": { path: "/ai-development/video-analysis", source: "ai_video_analysis", service: "sports-ai", h1: "動画解析AI開発" },
  "image-recognition": { path: "/ai-development/image-recognition", source: "ai_image_recognition", service: "sports-ai", h1: "画像認識・画像解析AI開発" },
  "mvp-development": { path: "/ai-development/mvp-development", source: "mvp_development", service: "product", h1: "MVP・新規サービス開発" },
}

test("four specialist pages keep fixed URLs, classifications and one page-specific H1", () => {
  assert.deepEqual([...specialistPageIds], Object.keys(expected))
  const titles = new Set()
  for (const id of specialistPageIds) {
    const page = specialistPages[id]
    const want = expected[id]
    assert.equal(page.path, want.path)
    assert.equal(page.source, want.source)
    assert.equal(page.defaultService, want.service)
    assert.equal(page.h1, want.h1)
    titles.add(page.title)
    const meta = specialistMetadata(id)
    assert.equal(meta.alternates.canonical, page.path, "self canonical, never the hub")
    assert.equal(meta.openGraph.url, "https://cyberknock.jp" + page.path)
    assert.ok(page.description.length >= 70 && page.description.length <= 160, id)
    const file = "app" + page.path + "/page.tsx"
    assert.ok(existsSync(new URL("../" + file, import.meta.url)), file)
    const source = read(file)
    assert.doesNotMatch(source, /<h1\b/, "the shared hero renders the only H1")
    assert.match(source, /<SpecialistShell id=\{id\}>/)
    assert.match(source, /<SpecialistContact\b/)
    assert.match(source, new RegExp(`const id = "${id}" as const`))
    const href = new URL(specialistContactHref(id), "https://cyberknock.jp")
    assert.equal(href.pathname, page.path)
    assert.equal(href.searchParams.get("service"), want.service)
    assert.equal(href.hash, "#contact")
  }
  assert.equal(titles.size, 4)
  const shared = read("components/development/specialist-lp.tsx")
  assert.equal((shared.match(/<h1\b/g) || []).length, 1)
  assert.match(shared, /<ContactForm source=\{page\.source\} defaultService=\{page\.defaultService\} \/>/)
  assert.match(shared, /<SiteHeader consultationHref=\{contactHref\}/, "header CTA stays on the page's own form")
})

test("structured data describes the visible page and links to the existing organization only", () => {
  for (const id of specialistPageIds) {
    const graph = specialistJsonLd(id)["@graph"]
    assert.deepEqual(graph.map((node) => node["@type"]), ["WebPage", "Service", "BreadcrumbList"])
    const json = JSON.stringify(graph)
    assert.match(json, /"provider":\{"@id":"https:\/\/cyberknock\.jp\/#organization"\}/)
    assert.doesNotMatch(json, /AggregateRating|Review|"offers"|FAQPage/)
    assert.equal(graph[2].itemListElement[1].item, "https://cyberknock.jp/ai-development")
  }
})

test("analytics keeps the four pages and six new guides out of other/home buckets", () => {
  const pages = {
    "/ai-development/ai-app-development": "ai_app_development",
    "/ai-development/video-analysis": "ai_video_analysis",
    "/ai-development/image-recognition": "ai_image_recognition",
    "/ai-development/mvp-development": "mvp_development",
  }
  for (const [path, category] of Object.entries(pages)) {
    assert.equal(pageCategory(path + "?email=qa@example.test#contact"), category)
    assert.equal(pageCategory(category), category, "ContactForm source prop resolves to itself")
    assert.equal(safeAnalyticsParams({ source: category }).source, category)
    const calls = []
    global.window = { location: new URL("https://cyberknock.jp" + path + "?service=product&email=qa@example.test"), gtag: (...args) => calls.push(args) }
    try {
      trackEvent("contact_form_success", { source: category, service: "product", message: "secret", email: "qa@example.test" })
      assert.equal(calls[0][2].page, category)
      assert.equal(calls[0][2].page_location, "https://cyberknock.jp" + path)
      assert.doesNotMatch(JSON.stringify(calls), /qa@example\.test|secret|service=product/)
    } finally { delete global.window }
  }
  for (const slug of ["ai-app-development-cost", "image-recognition-ai-development-cost", "mvp-development-cost", "existing-app-ai-integration", "ai-app-running-cost", "mvp-scope-validation", "ai-app-subscription-design", "image-ai-evaluation-data", "ai-coaching-app-development"]) {
    assert.equal(safeAnalyticsParams({ guide: slug }).guide, slug)
    assert.notEqual(pageCategory("/insights/" + slug), "other")
  }
  assert.deepEqual(safeAnalyticsParams({ location: "pricing" }), { location: "pricing" })
  assert.deepEqual(safeAnalyticsParams({ source: "ai_video_poc" }), {})
})

test("new guides route to their specialist page and are accepted only there, in client and API alike", async () => {
  const mapping = {
    "ai-app-development-cost": ["ai_app_development", "product"],
    "image-recognition-ai-development-cost": ["ai_image_recognition", "sports-ai"],
    "mvp-development-cost": ["mvp_development", "product"],
    "existing-app-ai-integration": ["ai_app_development", "ai-improvement"],
    "ai-app-running-cost": ["ai_app_development", "product"],
    "mvp-scope-validation": ["mvp_development", "product"],
    "ai-app-subscription-design": ["ai_app_development", "ai-improvement"],
    "image-ai-evaluation-data": ["ai_image_recognition", "sports-ai"],
    "ai-coaching-app-development": ["ai_video_analysis", "sports-ai"],
  }
  for (const [guide, [source, service]] of Object.entries(mapping)) {
    const entry = consultationForGuide(guide)
    assert.equal(entry.source, source)
    const url = new URL(entry.href, "https://cyberknock.jp")
    assert.equal(url.pathname, specialistPages[Object.keys(expected).find((id) => expected[id].source === source)].path)
    assert.equal(url.searchParams.get("service"), service)
    assert.equal(guideFromContactSearch(url.search, source), guide)
    assert.equal(guideFromContactSearch(url.search, "ai_development"), undefined)
    assert.equal(validateContact({ ...base, source, guide, service }).data.guide, guide)
    assert.equal(validateContact({ ...base, source: "ai_development", guide, service }).data.guide, undefined)
    const payloads = []
    const response = await handleContact(
      new Request("https://cyberknock.jp/contact", { method: "POST", headers: { "content-type": "application/json", origin: "https://cyberknock.jp" }, body: JSON.stringify({ ...base, source, guide, service }) }),
      { SLACK_WEBHOOK_URL: "https://example.test/mock-only" },
      async (_url, init) => { payloads.push(JSON.parse(init.body)); return new Response("ok") },
    )
    assert.equal(response.status, 200)
    assert.equal(payloads.length, 1)
    assert.ok(payloads[0].blocks[0].text.text.includes(`(${source})`))
    assert.ok(payloads[0].blocks[0].text.text.includes(guideConsultations[guide].label))
  }
})

test("video guides keep published /ai-development deep links working while defaulting to the video page", () => {
  for (const guide of ["ai-video-analysis-poc-cost", "ai-video-analysis-development-request"]) {
    assert.deepEqual([...guideSources(guide)], ["ai_video_analysis", "ai_development"])
    const entry = consultationForGuide(guide)
    const primary = new URL(entry.href, "https://cyberknock.jp")
    assert.equal(primary.pathname, "/ai-development/video-analysis")
    assert.equal(primary.searchParams.get("service"), "sports-ai")
    const legacy = "?service=sports-ai&guide=" + guide
    assert.equal(guideFromContactSearch(legacy, "ai_development"), guide)
    assert.equal(guideFromContactSearch(primary.search, "ai_video_analysis"), guide)
    for (const source of ["ai_development", "ai_video_analysis"]) {
      const data = validateContact({ ...base, source, guide, service: "sports-ai" }).data
      assert.equal(data.guide, guide)
      assert.match(buildSlackPayload(data).blocks[0].text.text, new RegExp("相談リンクのガイド: .+\\(" + guide + "\\)"))
    }
    for (const source of ["ai_app_development", "ai_image_recognition", "mvp_development", "home", "business_systems", "other", "ai_video_poc"]) {
      assert.equal(validateContact({ ...base, source, guide }).data.guide, undefined, source)
      assert.equal(guideFromContactSearch(legacy, source), undefined, source)
    }
  }
  // Only explicitly listed legacy sources are accepted; nothing is wildcarded.
  assert.match(functionSource, /"ai-video-analysis-poc-cost": Object\.freeze\(\["ai_video_analysis", "ai_development"\]\)/)
  for (const guide of Object.keys(guideConsultations)) {
    const fnSources = functionSource.match(new RegExp(`"${guide}": Object\\.freeze\\((\\[[^\\]]*\\])\\)`))?.[1]
    assert.ok(fnSources, guide)
    assert.deepEqual(JSON.parse(fnSources), [...guideSources(guide)], "client and API allow the same sources for " + guide)
  }
})

test("unknown sources fall back to other and the image/video theme label is not limited to sports", () => {
  for (const source of ["ai_app_development", "ai_video_analysis", "ai_image_recognition", "mvp_development"]) {
    assert.equal(validateContact({ ...base, source }).data.source, source)
  }
  for (const source of ["ai-app-development", "video_analysis", ["ai_video_analysis"], "__proto__"]) {
    assert.equal(validateContact({ ...base, source }).data.source, "other")
  }
  const form = read("components/contact-form.tsx")
  assert.match(form, /\["sports-ai", "画像・動画解析AI"\]/)
  assert.match(functionSource, /"sports-ai": "画像・動画解析AI"/)
  assert.doesNotMatch(form + functionSource, /動画・画像解析／スポーツAI/)
})

test("each specialist page shows its own inquiry hint and falls back to the theme hint when changed", () => {
  assert.match(inquiryMessageHint("ai_app_development", "product"), /Web・iOS・Android/)
  assert.match(inquiryMessageHint("ai_video_analysis", "sports-ai"), /撮影方法/)
  assert.match(inquiryMessageHint("ai_image_recognition", "sports-ai"), /画像の種類/)
  assert.match(inquiryMessageHint("mvp_development", "product"), /中心となる機能/)
  assert.match(inquiryMessageHint("ai_app_development", "ai-improvement"), /追加・改修したいAI機能/)
  assert.match(inquiryMessageHint("mvp_development", "advisory"), /技術・事業上の判断/)
  assert.doesNotMatch(inquiryMessageHint("home", "product"), /中心となる機能/)
})

test("published prices come from one definition and match the approved scope", () => {
  assert.deepEqual(developmentStages.map((stage) => [stage.title, stage.price]), [
    ["小規模技術検証", "30万〜80万円"],
    ["本格PoC", "80万〜250万円"],
    ["新規事業MVP開発", "300万〜800万円"],
    ["本開発・既存システム統合", "個別見積もり"],
    ["継続開発・運用改善", "個別見積もり"],
  ])
  assert.equal(mvpPlan.range, "300万〜800万円")
  assert.ok(!("standardManYen" in mvpPlan))
  assert.deepEqual([...mvpPlan.rangeManYen], [300, 800])
  assert.match(mvpPlan.separate, /両OS/)
  assert.equal(practicalityAssessment.price, "60万円")
  for (const limit of ["1用途", "最大2方式", "最大30単位", "合計15分", "50枚"]) assert.ok(practicalityAssessment.scope.includes(limit), limit)
  const files = ["app/ai-development/page.tsx", ...specialistPageIds.map((id) => "app" + specialistPages[id].path + "/page.tsx"), "components/development/specialist-lp.tsx", "lib/b2b-development-insights.ts"]
  for (const file of files) {
    const source = read(file)
    // Retired proposal prices for production image/video development must not reappear.
    assert.doesNotMatch(source, /250万〜800万円|標準400万円|月額?20万円|認識精度99|精度\d+％を保証/, file)
    assert.doesNotMatch(source, /税抜/, file + " uses 税別 for prices")
  }
  // Pages read prices from the shared definition rather than re-typing them.
  for (const id of specialistPageIds) {
    const source = read("app" + specialistPages[id].path + "/page.tsx")
    assert.doesNotMatch(source, /"60万円"|"300万〜800万円"/, id)
  }
})

test("internal links on the new pages and articles point to routes that exist", () => {
  const routes = new Set(["/", "/ai-development", "/insights", "/security", "/privacy-policy", "/sports-dx",
    "/cases/ai-sports-trainer", "/demos/ai-sports-trainer", "/services/business-automation", "/services/business-systems",
    "/ai-development/ai-quality-evaluation", ...specialistPageIds.map((id) => specialistPages[id].path), ...insights.map((a) => "/insights/" + a.slug)])
  const files = [...specialistPageIds.map((id) => "app" + specialistPages[id].path + "/page.tsx"), "app/ai-development/page.tsx", "lib/b2b-development-insights.ts", "lib/b2b-insights.ts", "lib/b2b-video-analysis-procurement.ts", "lib/site.ts", "components/business-service-page.tsx", "app/cases/ai-sports-trainer/content.tsx"]
  for (const file of files) {
    for (const [, href] of read(file).matchAll(/href[=:]\s*\{?\s*"(\/[^"#?]*)/g)) {
      if (/^\/(images|videos|templates)\//.test(href)) assert.ok(existsSync(new URL("../public" + href, import.meta.url)), `${file}: ${href}`)
      else assert.ok(routes.has(href.replace(/\/$/, "") || "/"), `${file}: ${href}`)
    }
  }
  for (const article of insights) {
    for (const slug of article.relatedSlugs ?? []) assert.ok(insights.some((a) => a.slug === slug), `${article.slug} -> ${slug}`)
  }
})

test("new commercial guides cite dated primary sources and separate assumptions from facts", () => {
  const development = insights.filter((a) => ["ai-app-development-cost", "image-recognition-ai-development-cost", "mvp-development-cost", "existing-app-ai-integration", "ai-app-running-cost", "mvp-scope-validation", "ai-app-subscription-design", "image-ai-evaluation-data", "ai-coaching-app-development"].includes(a.slug))
  assert.equal(development.length, 9)
  for (const article of development) {
    assert.ok(article.sources && article.sources.length >= 1, article.slug)
    for (const source of article.sources) {
      assert.match(source.url, /^https:\/\//)
      // Sources are re-verified when an article is materially revised; the date records that check.
      assert.match(source.retrieved, /^(2026-11-(29|30)|2026-12-01)$/)
      assert.ok(source.note.length > 10)
    }
    assert.ok(article.relatedSlugs && article.relatedSlugs.length >= 1 && article.relatedSlugs.length <= 3, article.slug)
    assert.ok(article.relatedResources.some((r) => r.href === consultationForGuide(article.slug).path), article.slug + " links to its main page")
    const text = JSON.stringify(article)
    if (/計算例/.test(text)) assert.match(text, /仮定/, article.slug)
    assert.doesNotMatch(text, /導入実績\d|導入社数|削減しました|売上が\d/, article.slug)
  }
  const runningCost = development.find((a) => a.slug === "ai-app-running-cost")
  assert.match(JSON.stringify(runningCost), /計算例（説明のための仮定）/)
})


test("specialist hero copy is compact and CI gates every specialist route", () => {
  for (const id of specialistPageIds) {
    const file = "app" + specialistPages[id].path + "/page.tsx"
    const hero = read(file).split("<SpecialistHero")[1].split("visual={")[0]
    assert.ok([...specialistPages[id].h1].length <= 14, id)
    assert.ok([...hero.match(/body="([^"]+)"/)[1]].length <= 65, id)
    if (id === "mvp-development") {
      assert.match(hero, /primaryLabel="無料で開発相談する"/)
      assert.match(hero, /note="初回相談無料・全国オンライン対応"/)
    } else {
      assert.match(hero, /primaryLabel="[^"]+開発範囲を相談する"/)
      assert.match(hero, /初回の適合確認・概算は無料/)
      assert.match(hero, /データ検証・詳細設計は範囲と費用を合意/)
    }
  }
  const audit = read("scripts/audit-lighthouse.mjs")
  for (const id of specialistPageIds) assert.ok(audit.includes("'"+specialistPages[id].path+"'"), id)
  assert.match(audit, /pagesForStage\(stage\)/)
  assert.match(audit, /stage === 'before' \? legacyPages : \[\.\.\.legacyPages, \.\.\.specialistPages\]/)
  assert.match(audit, /const targets = labTargets/)
  assert.match(audit, /goals: \{ lcpMs: lcpGoalMs \}/)
  assert.match(audit, /lcpWarnings\(combined\)/)
  assert.match(audit, /specialistPages\.some/)
  const css = read("app/ai-development/specialist.module.css")
  assert.doesNotMatch(css, /text-wrap:\s*(balance|pretty)/)
})


test("initial navigation does not speculatively fetch other acquisition routes and image galleries remain responsive", () => {
  const header = read("components/site-header.tsx")
  const shared = read("components/development/specialist-lp.tsx")
  assert.match(header, /href="\/" prefetch=\{false\} className="brand"/)
  assert.match(header, /href=\{contactHref\} prefetch=\{false\}/)
  assert.match(shared, /href="\/" prefetch=\{false\}>Cyber Knock/)
  assert.match(shared, /href="\/ai-development" prefetch=\{false\}/)
  const hub = read("app/ai-development/page.tsx")
  assert.match(hub, /href=\{area.path\} prefetch=\{false\}/)
  const image = read("app/ai-development/image-recognition/page.tsx")
  assert.match(image, /sizes="auto, \(max-width: 600px\) min\(74vw, 240px\)/)
  assert.match(image, /fetchPriority="high" decoding="async" alt=\{storeImages\[0\].alt\}/)
  for (const name of ["meal-analysis", "lipid-report", "lab-history"]) {
    assert.ok(existsSync(new URL("../public/images/product/choleste-store-" + name + "-480.webp", import.meta.url)))
    assert.ok(hub.includes("choleste-store-" + name + "-480.webp 480w"))
    assert.ok(hub.includes("choleste-store-" + name + ".webp 804w"))
  }
})

test("acquisition pages lead with estimates while scoped reference prices remain in cost guides", () => {
  const hub = read("app/ai-development/page.tsx")
  assert.doesNotMatch(hub, /mvpPlan\.(range|standard)|practicalityAssessment\.price|item\.price|detail\.price|\d+万円/)
  for (const id of ["ai-app-development", "video-analysis", "image-recognition"]) {
    const page = read("app/ai-development/" + id + "/page.tsx")
    assert.doesNotMatch(page, /mvpPlan\.(range|standard)|practicalityAssessment\.price|\d+万円|developmentStage\("poc"\)\.price/, id)
    assert.match(page, /個別にお見積もり|個別に見積もります/, id)
  }
  const shared = read("components/development/specialist-lp.tsx")
  assert.doesNotMatch(shared, /practicalityAssessment\.price|small\.price|poc\.price/)
  const mvp = read("app/ai-development/mvp-development/page.tsx")
  assert.equal((mvp.match(/mvpPlan\.range\b/g) || []).length, 1)
  assert.doesNotMatch(mvp, /mvpPlan\.standard|practicalityAssessment\.price|標準500万円|proofLine=/)
  assert.doesNotMatch(read("lib/ai-development-pages.ts"), /標準500万円/)
  const business = read("components/business-service-page.tsx")
  assert.match(business, /offer\.rangeManYen\[0\]/)
  assert.doesNotMatch(business, /standardManYen|monthlyManYen|priceSpecification|business-hero-price/)
  for (const p of ["lib/b2b-insights.ts", "lib/b2b-development-insights.ts"]) {
    const text = read(p)
    assert.match(text, /60万円/)
    assert.match(text, /300万〜800万円/)
    assert.doesNotMatch(text, /標準500万円|標準例[は、]?500万円/)
  }
})
