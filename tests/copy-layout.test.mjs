import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const casePage = readFileSync(new URL("../app/cases/ai-sports-trainer/content.tsx", import.meta.url), "utf8");
const sports = readFileSync(new URL("../app/sports-dx/content.tsx", import.meta.url), "utf8");
const footer = readFileSync(new URL("../components/site-footer.tsx", import.meta.url), "utf8");
const businessPage = readFileSync(new URL("../components/business-service-page.tsx", import.meta.url), "utf8");
const businessCss = readFileSync(new URL("../app/art-direction.css", import.meta.url), "utf8");

const headingById = (source, id) => {
  const re = new RegExp('<h[12][^>]*id="' + id + '"[^>]*>([\\s\\S]*?)</h[12]>');
  return source.match(re)?.[1] ?? null;
};

test("unnecessary manual line breaks remain absent from specified headings", () => {
  for (const id of ["case-title", "services-title", "process-title", "example-title", "specialist-title"]) {
    const heading = headingById(home, id);
    assert.ok(heading, id);
    assert.doesNotMatch(heading, /<br\b/, id);
  }
  assert.equal(headingById(home, "case-title"), "自社AIアプリの実績");
  const caseHero = casePage.match(/<h1 className="page-title">([\s\S]*?)<\/h1>/)?.[1];
  assert.ok(caseHero);
  assert.doesNotMatch(caseHero, /<br\b/);
  assert.match(caseHero.replace(/<[^>]+>/g, ""), /^AIを、次の練習につながる体験へ。$/);
  assert.match(footer, /つくる。その先の事業と、現場まで。/);
  assert.doesNotMatch(footer, /つくる。その先の<br\b/);
});

test("business service section titles use concise natural wrapping rather than forced breaks", () => {
  const titles = [...businessPage.matchAll(/<h2 className="business-title">([\s\S]*?)<\/h2>/g)].map(m => m[1]);
  assert.ok(titles.length >= 8);
  assert.ok(titles.includes("自社AIアプリの実績"));
  assert.doesNotMatch(businessPage, /使う人の画面と、運用まで。/);
  for (const title of titles) {
    assert.doesNotMatch(title, /<br\b|<span\b/);
    const variants = title.startsWith("{") ? [...title.matchAll(/"([^"]+)"/g)].map(m => m[1]) : [title];
    assert.ok(variants.every(value => [...value].length <= 12), title);
  }
  const style = businessCss.match(/\.business-title\s*\{([^}]+)\}/)?.[1];
  assert.match(style, /text-wrap: normal/);
  assert.match(style, /word-break: auto-phrase/);
  assert.doesNotMatch(style, /white-space:\s*nowrap|text-wrap:\s*balance/);
});

test("the profile badge and redundant sports-DX evidence section are removed", () => {
  assert.doesNotMatch(home, /<span className="tag">2024年 独立<\/span>/);
  assert.doesNotMatch(sports, /公開後の課題にも、向き合っています。/);
  assert.doesNotMatch(sports, /evidence-heading/);
  assert.match(sports, /05 \/ ご相談にあたって/);
  assert.doesNotMatch(sports, /06 \/ ご相談にあたって/);
});
