/** Fixed consultation contexts, not user identity or acquisition attribution. */
export const guideConsultations = {
  "ai-development-outsourcing-guide": {
    source: "ai_development", path: "/ai-development",
    label: "AI開発会社の選び方と費用",
    service: "advisory",
    cta: "開発範囲・概算費用を相談する（無料）",
    heading: "外注する範囲を、一緒に整理しませんか。",
    lead: "解決したい業務課題、必要な機能、希望時期から、最初に検証することと実装範囲を整理します。予算や仕様は未定でも構いません。",
  },
  "ai-poc-process-evaluation": {
    source: "ai_development", path: "/ai-development",
    label: "AI PoCの進め方と評価基準",
    service: "advisory",
    cta: "PoCの必要性・評価基準を相談する（無料）",
    heading: "検証で、何を判断できればよいですか。",
    lead: "実現したいこと、使えるデータ、判断に必要な品質や費用をお聞かせください。PoCを省いて実装から進める場合も含めて整理します。",
  },
  "ai-video-analysis-poc-cost": {
    source: "ai_video_analysis", path: "/ai-development/video-analysis", legacySources: ["ai_development"],
    label: "AI動画解析の開発費用とPoCの見積ポイント",
    service: "sports-ai",
    cta: "動画解析の検証範囲・見積を相談する（無料）",
    heading: "見積もりの前に、検証条件を整理。",
    lead: "対象の映像、取り出したい情報、品質や処理時間の条件を、分かる範囲でお聞かせください。機密動画の添付は不要です。",
  },
  "ai-video-analysis-development-request": {
    source: "ai_video_analysis", path: "/ai-development/video-analysis", legacySources: ["ai_development"],
    label: "AI動画解析システム開発の依頼ガイド",
    service: "sports-ai",
    cta: "動画解析システムの開発を相談する（無料）",
    heading: "映像から必要な情報を取り出す仕組みへ。",
    lead: "撮影条件、期待する出力、使う人、既存システムとの連携を整理して、技術検証から本番実装までの範囲を相談できます。",
  },
  "excel-systemization-cost": {"label":"Excel業務のシステム化にかかる費用","source":"business_systems","path":"/services/business-systems","service":"business-systems","cta":"Excel台帳の移行・費用を相談する（無料）","heading":"今のExcelで、どの作業が止まりますか。","lead":"使っている台帳、更新する人、引き継ぎや集計の負担から、残すものと移すものを整理します。"},
  "business-automation-cost": {"label":"業務自動化の外注費用","source":"business_automation","path":"/services/business-automation","service":"business-automation","cta":"自動化の範囲・費用を相談する（無料）","heading":"時間がかかる仕事を、一つ教えてください。","lead":"現在の手順と道具から、既存機能で済むか、連携や独自開発が必要かを整理します。"},
  "order-entry-automation": {"label":"受発注業務の自動化","source":"business_automation","path":"/services/business-automation","service":"business-automation","cta":"受注入力の自動化を相談する（無料）","heading":"受注の入力から確認・登録まで。","lead":"受信形式、件数、販売管理、困っている例外を文章でお聞かせください。実際の注文書の添付は不要です。"},
  "ai-adoption-cost": {"label":"中小企業のAI導入費用","source":"business_automation","path":"/services/business-automation","service":"business-automation","cta":"社内のAI導入・定着を相談する（無料）","heading":"何にAIを使うか、そこから相談できます。","lead":"対象部署、繰り返し行う仕事、現在使っているツールを教えてください。AIを使わない解決方法も比較します。"},
  "ai-app-development-cost": {
    source: "ai_app_development", path: "/ai-development/ai-app-development",
    label: "AIアプリ開発の費用と見積もりの内訳",
    service: "product",
    cta: "AIアプリの開発範囲と費用を相談する（無料）",
    heading: "見積もりの前に、作る範囲を一緒に決めませんか。",
    lead: "使う人、入力するもの、返したい結果、Web・iOS・Androidの希望を分かる範囲でお知らせください。含める範囲と別途になる範囲を分けてご案内します。",
  },
  "image-recognition-ai-development-cost": {
    source: "ai_image_recognition", path: "/ai-development/image-recognition",
    label: "画像認識AIの開発費用と発注条件",
    service: "sports-ai",
    cta: "画像AIの用途と開発範囲を相談する（無料）",
    heading: "どんな画像から、何を取り出したいですか。",
    lead: "画像の種類、読み取りたい項目、現在の確認方法、結果を渡したい先を文章でお知らせください。初回に画像を添付する必要はありません。",
  },
  "mvp-development-cost": {
    source: "mvp_development", path: "/ai-development/mvp-development",
    label: "MVP開発の費用と含まれる範囲",
    service: "product",
    cta: "MVPの開発範囲と費用を相談する（無料）",
    heading: "最初に試す範囲を、一緒に絞り込みます。",
    lead: "対象の顧客、解決したい課題、試したい中心機能、希望時期を分かる範囲でお知らせください。標準範囲に収まるかと、別途になる項目をご案内します。",
  },
  "existing-app-ai-integration": {
    source: "ai_app_development", path: "/ai-development/ai-app-development",
    label: "既存アプリへAI機能を追加する進め方",
    service: "ai-improvement",
    cta: "既存アプリへのAI追加を相談する（無料）",
    heading: "今のアプリを活かして、AI機能を加える。",
    lead: "追加したい機能、現在のアプリの構成、AIへ送れるデータ、結果を表示する画面を分かる範囲でお知らせください。ソースコードや機密データの送付は不要です。",
  },
  "ai-app-running-cost": {
    source: "ai_app_development", path: "/ai-development/ai-app-development",
    label: "AIアプリの運用費と料金設計",
    service: "product",
    cta: "AIアプリの運用費を含めて相談する（無料）",
    heading: "公開後の費用まで見込んで設計します。",
    lead: "想定する利用者数と利用頻度、1回の処理で扱う画像・動画・文章、料金プランの考え方を分かる範囲でお知らせください。",
  },
  "ai-app-subscription-design": {
    source: "ai_app_development", path: "/ai-development/ai-app-development",
    label: "AIアプリのサブスクリプション設計",
    service: "ai-improvement",
    cta: "利用枠と課金を含めてAI機能を相談する（無料）",
    heading: "既存のプランに、続けられるAI機能を。",
    lead: "現在のプランと課金の仕組み、追加したいAI機能、想定する利用回数を分かる範囲でお知らせください。原価と利用枠の考え方から整理します。",
  },
  "image-ai-evaluation-data": {
    source: "ai_image_recognition", path: "/ai-development/image-recognition",
    label: "画像AI開発で必要な評価データと検収基準",
    service: "sports-ai",
    cta: "画像AIの評価方法と開発範囲を相談する（無料）",
    heading: "何を正解とするかから、一緒に決めます。",
    lead: "対象の画像、読み取りたい項目や分類、正解を判断できる方、現在の確認方法を分かる範囲でお知らせください。初回に画像を添付する必要はありません。",
  },
  "ai-coaching-app-development": {
    source: "ai_video_analysis", path: "/ai-development/video-analysis",
    label: "AIコーチング機能の開発",
    service: "sports-ai",
    cta: "AIコーチング機能の開発を相談する（無料）",
    heading: "動画に、根拠のある助言を返す機能へ。",
    lead: "対象の競技や動作、撮影の方法、現在のサービスと指導者の関わり方を分かる範囲でお知らせください。初回に動画を添付する必要はありません。",
  },
  "mvp-scope-validation": {
    source: "mvp_development", path: "/ai-development/mvp-development",
    label: "MVPで作る範囲と検証する指標",
    service: "product",
    cta: "MVPで確かめることを相談する（無料）",
    heading: "公開後に何を確かめるか、先に決めましょう。",
    lead: "試してもらう顧客、中心機能、判断したいこと（使われるか、続くか、支払うか）を分かる範囲でお知らせください。",
  },
  "ai-build-buy-outsource-comparison": {
    source: "ai_app_development", path: "/ai-development/ai-app-development",
    label: "AI機能の内製・既製API・外注の比較",
    service: "ai-improvement",
    cta: "AI機能の分担・実装範囲を相談する（無料）",
    heading: "自社で持つ範囲と、専門部分の分担を整理します。",
    lead: "現在の開発体制、追加したい機能、既製APIで満たせない条件を分かる範囲でお知らせください。方式の選定と、運用まで含めた責任分担から相談できます。",
  },
} as const

export type B2BGuide = keyof typeof guideConsultations
export type ConsultationService = "advisory" | "sports-ai" | "product" | "ai-improvement" | "business-automation" | "business-systems"

/** Contact pages whose consultation themes include all AI / new-service development options. */
export const developmentSources = ["ai_development", "ai_app_development", "ai_video_analysis", "ai_image_recognition", "mvp_development"] as const

export function isDevelopmentSource(source: string): boolean {
  return (developmentSources as readonly string[]).includes(source)
}

export function isB2BGuide(value: unknown): value is B2BGuide {
  return typeof value === "string" && Object.hasOwn(guideConsultations, value)
}

/**
 * The primary source plus, for guides that moved to a specialist page, the exact legacy
 * source that published deep links still use. Never a wildcard.
 */
export function guideSources(guide: B2BGuide): readonly string[] {
  const config: { source: string; legacySources?: readonly string[] } = guideConsultations[guide]
  return [config.source, ...(config.legacySources ?? [])]
}

export function isGuideForSource(value: unknown, source: string): value is B2BGuide {
  return isB2BGuide(value) && guideSources(value).includes(source)
}

export function guideFromContactSearch(rawSearch: string, source: string): B2BGuide | undefined {
  if (rawSearch.length > 512) return undefined
  const values = new URLSearchParams(rawSearch).getAll("guide")
  return values.length === 1 && isGuideForSource(values[0], source) ? values[0] : undefined
}

export function guideContactHref(guide: B2BGuide, service: ConsultationService): string {
  const config = guideConsultations[guide]
  const selected = isDevelopmentSource(config.source) ? service : config.service
  return config.path + "?" + new URLSearchParams({ service: selected, guide }).toString() + "#contact"
}

export function consultationForGuide(slug: string) {
  if (!isB2BGuide(slug)) {
    return {
      guide: undefined, service: undefined, path: "/ai-development", source: "ai_development", href: "/ai-development#contact",
      cta: "開発について相談する（無料）",
      heading: "最初は、可能性の確認から。",
      lead: "実現したい業務・機能、現在の仕組み、判断したいことを教えてください。仕様が未定でも相談できます。",
    }
  }
  const config = guideConsultations[slug]
  return { ...config, guide: slug, href: guideContactHref(slug, config.service) }
}

const specialistPageHints: Record<string, { service: string; hint: string }> = {
  ai_app_development: { service: "product", hint: "使う人、入力するもの（写真・動画・文章など）、返したい結果、Web・iOS・Androidの希望、現在のサービスの有無、希望時期を分かる範囲で。" },
  ai_video_analysis: { service: "sports-ai", hint: "撮影方法（固定カメラ・スマートフォンなど）、取り出したい動きや場面、結果を確認する人、必要な出力を分かる範囲で。初回に動画を添付する必要はありません。" },
  ai_image_recognition: { service: "sports-ai", hint: "画像の種類、読み取りたい項目、現在の確認方法、結果を渡したいシステムや画面を分かる範囲で。初回に画像を添付する必要はありません。" },
  mvp_development: { service: "product", hint: "試してもらいたい顧客、解決したい課題、中心となる機能、試用できる相手の有無、希望時期と予算帯を分かる範囲で。" },
}

export function inquiryMessageHint(source: string, service: string): string {
  const fallback = "実現したいこと、困っていること、希望時期など、分かる範囲でお聞かせください。"
  if (service === "business-automation") return "例：メールで受けた注文を販売管理に入力し直しています。今の手順、使っている道具、特に時間のかかる作業をお聞かせください。"
  if (service === "business-systems") return "例：顧客・案件管理や申請・承認の仕組みを整えたい。現在の業務や使っているツール、必要な機能を分かる範囲でお聞かせください。"
  if (source === "home" && !service) return "例：見積を作るたびに単価を探す、日報をExcelへ転記するなど。困っている仕事を一つお聞かせください。"
  if (!isDevelopmentSource(source)) return fallback
  const pageHint = specialistPageHints[source]
  if (pageHint && (!service || service === pageHint.service)) return pageHint.hint
  switch (service) {
    case "sports-ai":
      return "対象の動画・画像、撮影条件、取り出したい情報、判断したい品質・希望時期を分かる範囲で。動画や機密資料は添付・記載しなくて構いません。"
    case "ai-improvement":
      return "追加・改修したいAI機能、現在の仕組み、品質・処理時間・原価など実装上の課題を分かる範囲で。ログ原文や機密データは不要です。"
    case "product":
      return "対象ユーザー、解決したい課題、最初に必要な機能、Web・モバイルの希望、公開したい時期を分かる範囲で。"
    case "advisory":
      return "相談したい技術・事業上の判断、現在の開発段階、検証したい条件、希望時期を分かる範囲で。仕様や予算は未定で構いません。"
    default:
      return fallback + " 機密資料や動画の共有は、必要になった段階で方法を合意します。"
  }
}
