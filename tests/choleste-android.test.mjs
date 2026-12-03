import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8")
test("Choleste Android release is linked on every first-party product proof page", () => {
  assert.match(read("lib/site.ts"), /cholesteGooglePlay: "https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.harutowatanabe\.ldlcoach"/)
  for (const path of ["app/page.tsx", "app/ai-development/page.tsx", "app/ai-development/ai-app-development/page.tsx", "app/ai-development/image-recognition/page.tsx", "app/ai-development/mvp-development/page.tsx"]) {
    const source = read(path)
    assert.match(source, /href=\{site\.cholesteAppStore\}/, path)
    const links = source.match(/<a\s+href=\{site\.cholesteGooglePlay\}[\s\S]*?<\/a>/g) || []
    assert.equal(links.length, 1, path)
    assert.match(links[0], /data-track="store_click"/, path)
    assert.match(links[0], /data-store="google_play"/, path)
    assert.match(links[0], /rel="noopener noreferrer"/, path)
    assert.doesNotMatch(source, /iOS \/ Web|iOS\u30fbWeb/, path)
  }
  assert.match(read("app/layout.tsx"), /"@id": "https:\/\/choleste-coach\.com\/#app",[\s\S]*?operatingSystem: "iOS, Android"/)
})
