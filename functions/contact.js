// Cloudflare Pages Function. The existing Slack destination stays in the environment.
// No submission data or webhook errors are written to logs or returned to callers.
const MAX_BODY_BYTES = 24_000;
const LIMITS = { name: 100, email: 254, company: 200, message: 5_000 };
const BUDGETS = new Set(["", "undecided", "under_50", "50_100", "100_300", "300_500", "over_500"]);
const SERVICES = new Set(["", "business-automation", "business-systems", "sports-ai", "product", "ai-improvement", "advisory", "sports-dx", "other"]);
const PROJECT_STAGES = new Set(["", "planning", "validation", "development", "operating"]);
const DISCOVERY_SOURCES = new Set(["", "search", "ai_assistant", "zenn", "qiita", "github", "product", "referral", "other"]);
// Optional, fixed consultation-link context. Never infer acquisition or accept a raw URL.
const GUIDE_LABELS = Object.freeze({
  "ai-development-outsourcing-guide": "AI開発会社の選び方と費用",
  "ai-poc-process-evaluation": "AI PoCの進め方と評価基準",
  "ai-video-analysis-poc-cost": "AI動画解析の開発費用とPoCの見積ポイント",
  "ai-video-analysis-development-request": "AI動画解析システム開発の依頼ガイド",
  "excel-systemization-cost": "Excel業務のシステム化にかかる費用",
  "business-automation-cost": "業務自動化の外注費用",
  "order-entry-automation": "受発注業務の自動化",
  "ai-adoption-cost": "中小企業のAI導入費用",
  "ai-app-development-cost": "AIアプリ開発の費用と見積もりの内訳",
  "image-recognition-ai-development-cost": "画像認識AIの開発費用と発注条件",
  "mvp-development-cost": "MVP開発の費用と含まれる範囲",
  "existing-app-ai-integration": "既存アプリへAI機能を追加する進め方",
  "ai-app-running-cost": "AIアプリの運用費と料金設計",
  "mvp-scope-validation": "MVPで作る範囲と検証する指標",
  "ai-app-subscription-design": "AIアプリのサブスクリプション設計",
  "image-ai-evaluation-data": "画像AI開発で必要な評価データと検収基準",
  "ai-coaching-app-development": "AIコーチング機能の開発",
  "ai-build-buy-outsource-comparison": "AI機能の内製・既製API・外注の比較",
});
// Allowed contact pages per guide. The first entry is the primary page; any further entry is an
// explicit legacy page that already-published deep links still use. Never a wildcard.
const GUIDE_SOURCES = Object.freeze({
  "ai-development-outsourcing-guide": Object.freeze(["ai_development"]),
  "ai-poc-process-evaluation": Object.freeze(["ai_development"]),
  "ai-video-analysis-poc-cost": Object.freeze(["ai_video_analysis", "ai_development"]),
  "ai-video-analysis-development-request": Object.freeze(["ai_video_analysis", "ai_development"]),
  "excel-systemization-cost": Object.freeze(["business_systems"]),
  "business-automation-cost": Object.freeze(["business_automation"]),
  "order-entry-automation": Object.freeze(["business_automation"]),
  "ai-adoption-cost": Object.freeze(["business_automation"]),
  "ai-app-development-cost": Object.freeze(["ai_app_development"]),
  "image-recognition-ai-development-cost": Object.freeze(["ai_image_recognition"]),
  "mvp-development-cost": Object.freeze(["mvp_development"]),
  "existing-app-ai-integration": Object.freeze(["ai_app_development"]),
  "ai-app-running-cost": Object.freeze(["ai_app_development"]),
  "mvp-scope-validation": Object.freeze(["mvp_development"]),
  "ai-app-subscription-design": Object.freeze(["ai_app_development"]),
  "image-ai-evaluation-data": Object.freeze(["ai_image_recognition"]),
  "ai-coaching-app-development": Object.freeze(["ai_video_analysis"]),
  "ai-build-buy-outsource-comparison": Object.freeze(["ai_app_development"]),
});
const isKnownGuide = value => typeof value === "string" && Object.hasOwn(GUIDE_LABELS, value) && Object.hasOwn(GUIDE_SOURCES, value);
const isGuideForSource = (value, source) => isKnownGuide(value) && typeof source === "string" && GUIDE_SOURCES[value].includes(source);
const SOURCES = new Set(["home", "business_automation", "business_systems", "sports_dx", "case_study", "security", "privacy", "ai_development", "ai_app_development", "ai_video_analysis", "ai_image_recognition", "mvp_development", "other"]);
const BUDGET_LABELS = { undecided: "相談して決めたい", under_50: "50万円未満", "50_100": "50〜100万円", "100_300": "100〜300万円", "300_500": "300〜500万円", over_500: "500万円以上" };
const SOURCE_LABELS = { business_automation: "業務自動化の相談ページ", business_systems: "業務システムの相談ページ", home: "ホーム", sports_dx: "スポーツDX", case_study: "アプリ事例", security: "セキュリティ", privacy: "プライバシー", ai_development: "AI・プロダクト開発の受託相談", ai_app_development: "AIアプリ開発の相談ページ", ai_video_analysis: "動画解析AI開発の相談ページ", ai_image_recognition: "画像認識AI開発の相談ページ", mvp_development: "MVP開発の相談ページ", other: "その他" };
const SERVICE_LABELS = { "business-automation": "AI導入・業務自動化", "business-systems": "業務システム開発", "sports-ai": "画像・動画解析AI", product: "Web・モバイルプロダクト開発", "ai-improvement": "AI機能の追加・改修", advisory: "開発顧問・技術支援", "sports-dx": "スポーツDX・AI実証", other: "相談しながら整理したい" };
const PROJECT_STAGE_LABELS = { planning: "企画・方式を検討中", validation: "技術検証・試作中", development: "開発中・公開準備中", operating: "既存サービスを運用中" };
const DISCOVERY_SOURCE_LABELS = { search: "検索エンジン", ai_assistant: "AI検索・生成AIの回答", zenn: "Zenn", qiita: "Qiita", github: "GitHub", product: "Cyber Knockの自社アプリ", referral: "知人・取引先からの紹介", other: "その他" };

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

async function readLimitedJson(request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) throw new RangeError("body_limit");
  if (!request.body) throw new SyntaxError("empty_body");
  const reader = request.body.getReader();
  const chunks = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BODY_BYTES) { await reader.cancel(); throw new RangeError("body_limit"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const body = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
}

export function validateContact(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { errors: { form: "入力内容を確認してください。" } };
  const errors = {};
  const data = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const raw = input[key];
    if (raw !== undefined && typeof raw !== "string") { errors[key] = "入力内容を確認してください。"; continue; }
    data[key] = (raw || "").trim();
    if (data[key].length > max) errors[key] = `${max}文字以内で入力してください。`;
  }
  if (!data.name) errors.name = "お名前を入力してください。";
  if (data.name && /[\r\n\u0000-\u001f]/.test(data.name)) errors.name = "お名前を確認してください。";
  if (data.email) data.email = data.email.normalize("NFKC").replace(/@(.+)$/, (_, domain) => `@${domain.toLowerCase()}`);
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > LIMITS.email) errors.email = "有効なメールアドレスを入力してください。";
  if (!data.message) errors.message = "ご相談内容を入力してください。";
  if (input.privacy !== true) errors.privacy = "プライバシーポリシーへの同意が必要です。";
  for (const [key, values] of [["budget", BUDGETS], ["service", SERVICES], ["projectStage", PROJECT_STAGES], ["discoverySource", DISCOVERY_SOURCES]]) {
    const value = input[key] === undefined ? "" : input[key];
    if (typeof value !== "string" || !values.has(value)) errors[key] = "選択肢から選んでください。";
    else data[key] = value;
  }
  data.source = SOURCES.has(input.source) ? input.source : "other";
  if (isGuideForSource(input.guide, data.source)) data.guide = input.guide;
  return Object.keys(errors).length ? { errors } : { data };
}

export function buildSlackPayload(data) {
  const details = `氏名: ${data.name}\nメール: ${data.email}\n会社名・組織名: ${data.company || "未入力"}\n相談テーマ: ${SERVICE_LABELS[data.service] || "未選択"}\nご予算: ${BUDGET_LABELS[data.budget] || "未選択"}\n相談元: ${SOURCE_LABELS[data.source] || "その他"} (${data.source})`;
  const characters = Array.from(data.message);
  const guideLine = isGuideForSource(data.guide, data.source)
    ? "\n相談リンクのガイド: " + GUIDE_LABELS[data.guide] + " (" + data.guide + ")" : "";
  // A declared discovery source is not analytics attribution or a qualified opportunity.
  const qualification = `\n現在の段階: ${PROJECT_STAGE_LABELS[data.projectStage] || "未選択"}\n知ったきっかけ（本人申告）: ${DISCOVERY_SOURCE_LABELS[data.discoverySource] || "未選択・不明"}`;
  const sections = [details + guideLine + qualification];
  for (let index = 0; index < characters.length; index += 2_500) {
    sections.push(`${index === 0 ? "ご相談内容:\n" : "（続き）\n"}${characters.slice(index, index + 2_500).join("")}`);
  }
  return {
    text: "Cyber KnockのWebサイトから新しいお問い合わせが届きました。",
    unfurl_links: false,
    unfurl_media: false,
    blocks: sections.map((text) => ({ type: "section", text: { type: "plain_text", text, emoji: false } })),
  };
}

export async function handleContact(request, env, fetchImpl = fetch) {
  const origin = request.headers.get("origin");
  if ((origin && origin !== new URL(request.url).origin) || request.headers.get("sec-fetch-site") === "cross-site") {
    return json({ ok: false, error: "このページから再度お試しください。" }, 403);
  }
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") || "")) {
    return json({ ok: false, error: "送信形式を確認してください。" }, 415);
  }
  let input;
  try { input = await readLimitedJson(request); }
  catch (error) {
    return json({ ok: false, error: error instanceof RangeError ? "入力内容が長すぎます。" : "入力内容を確認してください。" }, error instanceof RangeError ? 413 : 400);
  }
  // Honeypot is deliberately excluded from the accessible form and normal navigation.
  if (input && typeof input.website === "string" && input.website.trim()) return json({ ok: true });
  const validation = validateContact(input);
  if (validation.errors) return json({ ok: false, errors: validation.errors, error: "入力内容を確認してください。" }, 400);
  const webhookUrl = env?.SLACK_WEBHOOK_URL;
  if (typeof webhookUrl !== "string" || !webhookUrl.startsWith("https://")) {
    return json({ ok: false, error: "現在送信を受け付けられません。時間をおいて再度お試しください。" }, 503);
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8_000);
  try {
    const response = await fetchImpl(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildSlackPayload(validation.data)),
      signal: controller.signal,
    });
    if (!response.ok) return json({ ok: false, error: "送信を完了できませんでした。入力内容は残っています。時間をおいて再度お試しください。" }, 502);
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: "送信を完了できませんでした。入力内容は残っています。時間をおいて再度お試しください。" }, 502);
  } finally { clearTimeout(timeout); }
}

export function onRequest(context) {
  if (context.request.method === "POST") return handleContact(context.request, context.env);
  const response = json({ ok: false, error: "POSTを使用してください。" }, 405);
  response.headers.set("Allow", "POST");
  return response;
}

