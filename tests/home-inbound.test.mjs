import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8")
const metadata = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8")
const analytics = readFileSync(new URL("../lib/analytics.ts", import.meta.url), "utf8")

test("home hero states the brand promise, the business scope and a free consultation", () => {
  const hero = home.match(/<h1 id="hero-title"[^>]*>([\s\S]*?)<\/h1>/)?.[1]
  assert.ok(hero)
  assert.equal(hero.replace(/<[^>]+>/g, ""), "AIとシステムで、仕事を変える。")
  assert.match(home, /受発注・見積・報告/)
  assert.match(home, /中小・中堅企業の業務改善・AI導入・システム開発/)
  assert.match(home, /社内にIT担当者がいなくても、自社AIアプリを開発・運用するエンジニアが直接支援します。/)
  const heroCopy = home.slice(home.indexOf('className={styles.heroCopy}'), home.indexOf('className={styles.heroStage}'))
  assert.match(heroCopy, /業務の自動化から、社内システム・新しいサービスの開発まで。/)
  assert.match(heroCopy, /初回相談無料・全国オンライン対応/)
  assert.match(heroCopy, /予算・仕様は未定でも可/)
  assert.doesNotMatch(hero, /<br\b/)
  assert.match(metadata, /業務改善・自動化と業務システム開発 \| Cyber Knock/)
  assert.match(metadata, /既存ツールの活用から業務システムの導入・運用まで/)
})

test("lead CTAs take interested visitors to the contact form without unwanted sport preselection", () => {
  assert.match(home, /<Link href="#contact" className="button button-primary" data-track="cta_click" data-location="hero">無料で相談する/)
  assert.match(home, /<Link href="#contact" className="text-link inquiry-cta" data-track="cta_click" data-location="inquiry">相談内容を送る/)
  assert.match(home, /<Link href="\/\?service=product#contact" className="text-link case-consult-link" data-track="cta_click" data-location="case_study" data-service="product">/)
  assert.match(analytics, /"hero", "inquiry", "method"/)
})

test("buyer questions lead to both operations services and the specialist development pages", () => {
  for (const target of ["business-automation", "business-systems", "/ai-development", "/ai-development/ai-quality-evaluation"]) {
    assert.ok(home.includes('"' + target + '"'), target)
  }
  assert.match(home, /公開アプリを確認/)
})

test("home shows both first-party products with current, real imagery only", () => {
  const hero = home.slice(home.indexOf('aria-labelledby="hero-title"'), home.indexOf('id="services"'))
  assert.match(hero, /\/images\/product\/pitching-feedback\.webp/)
  assert.match(hero, /\/images\/product\/choleste-store-meal-analysis\.webp/)
  for (const image of ["choleste-store-meal-analysis", "choleste-store-lipid-report", "choleste-store-lab-history"]) {
    assert.ok(home.includes("/images/product/" + image + ".webp"), image)
  }
  assert.doesNotMatch(home, /choleste-meal-record/)
  assert.match(home, /site\.cholesteAppStore/)
  assert.doesNotMatch(home, /<BusinessOrderDemo \/>/)
  assert.ok(home.indexOf('id="services"') < home.indexOf('id="case-study"'))
  assert.ok(home.indexOf('id="case-study"') < home.indexOf('id="specialist-services"'))
  assert.ok(home.indexOf('id="specialist-services"') < home.indexOf('id="example"'))
  assert.match(home, /href="\/services\/business-automation#order-demo"/)
  const servicePage = readFileSync(new URL("../components/business-service-page.tsx", import.meta.url), "utf8")
  assert.match(servicePage, /id="order-demo"/)
  assert.match(servicePage, /<BusinessOrderDemo \/>/)
})

test("home presents service benefits rather than prices and routes visitors to detailed offers", () => {
  const offerings = home.match(/const offerings = \[([\s\S]*?)\] as const/)?.[1]
  const section = home.slice(home.indexOf('id="services"'), home.indexOf('id="case-study"'))
  assert.ok(offerings && section)
  assert.equal((offerings.match(/number: "/g) || []).length, 3)
  assert.equal((offerings.match(/href: businessPath\("business-automation"\)/g) || []).length, 1)
  assert.match(offerings, /AI導入・業務自動化/)
  assert.match(offerings, /業務システム開発/)
  assert.match(offerings, /新規サービス開発/)
  assert.doesNotMatch(offerings, /部署ごとのExcel/)
  assert.doesNotMatch(offerings, /price:|rangeManYen|standardManYen|万円/)
  assert.doesNotMatch(section, /offer\.price|offerPrice|万円/)
  assert.match(section, /課題やご予算に応じて、最適な支援内容をご提案します。参考料金は各サービスの詳細ページをご覧ください。/)
  assert.match(section, /href=\{offer\.href\} className=\{styles\.offerLink\}/)
  assert.match(section, /data-track="cta_click" data-location="inquiry" data-service=\{offer\.service\}/)
  assert.match(section, /支援内容・費用を見る/)
  assert.match(home, /href="#services"[^>]*>支援内容を見る/)
  assert.doesNotMatch(home, /料金はすべて税別の目安です/)
  const header = readFileSync(new URL("../components/site-header.tsx", import.meta.url), "utf8")
  const footer = readFileSync(new URL("../components/site-footer.tsx", import.meta.url), "utf8")
  assert.match(header, /href: "\/#services", label: "支援内容"/)
  assert.match(footer, /href="\/#services">支援内容<\/Link>/)
})
