/**
 * Specialist entry pages under /ai-development. Each page owns one buyer intent;
 * the hub keeps the general AI development / company-selection intent.
 * `source` is the fixed contact-page classification (not an acquisition channel).
 */
export const specialistPageIds = ["ai-app-development", "video-analysis", "image-recognition", "mvp-development"] as const
export type SpecialistPageId = (typeof specialistPageIds)[number]
export type SpecialistService = "product" | "sports-ai" | "ai-improvement"

export type SpecialistPage = {
  id: SpecialistPageId
  path: string
  source: string
  defaultService: SpecialistService
  title: string
  description: string
  h1: string
  breadcrumb: string
  serviceName: string
  serviceType: string
  hubLabel: string
}

const origin = "https://cyberknock.jp"

export const specialistPages: Record<SpecialistPageId, SpecialistPage> = {
  "ai-app-development": {
    id: "ai-app-development",
    path: "/ai-development/ai-app-development",
    source: "ai_app_development",
    defaultService: "product",
    title: "AIアプリ開発・既存アプリ／SaaSへのAI機能組み込み | Cyber Knock",
    description: "既存のアプリ・SaaSに、画像・動画AI機能を追加。会員・課金・画面・APIを活かし、結果表示、履歴、利用枠、品質評価、推論原価、公開後の改善まで設計・実装します。新規AIアプリ開発にも対応。",
    h1: "AIアプリ開発",
    breadcrumb: "AIアプリ開発",
    serviceName: "AIアプリ開発・既存アプリ／SaaSへのAI機能組み込み",
    serviceType: "既存Web・モバイルアプリ／SaaSへの画像・動画AI機能組み込み、AIアプリ開発",
    hubLabel: "AIアプリ開発",
  },
  "video-analysis": {
    id: "video-analysis",
    path: "/ai-development/video-analysis",
    source: "ai_video_analysis",
    defaultService: "sports-ai",
    title: "動画解析AI開発・姿勢推定・動作解析・AIコーチングの受託 | Cyber Knock",
    description: "スマートフォン動画や録画を、姿勢推定・動作解析・AIによる個別フィードバックへ。結果の可視化と履歴、撮影条件・品質・処理時間・原価の設計まで、既存のアプリや業務システムに組み込みます。",
    h1: "動画解析AI開発",
    breadcrumb: "動画解析AI開発",
    serviceName: "動画解析AI・姿勢推定・動作解析・AIコーチング機能の開発",
    serviceType: "動画解析AI開発、姿勢推定・骨格推定、動作解析、AIコーチング・個別フィードバック、場面抽出",
    hubLabel: "動画解析AI開発",
  },
  "image-recognition": {
    id: "image-recognition",
    path: "/ai-development/image-recognition",
    source: "ai_image_recognition",
    defaultService: "sports-ai",
    title: "画像認識AI・画像解析アプリの受託開発 | Cyber Knock",
    description: "写真からの情報抽出・分類、担当者の確認、記録との紐付け、レポートの下書き、既存システムへの連携まで。画像AIを業務やサービスで使える機能として開発し、Web・モバイルアプリに組み込みます。",
    h1: "画像認識・画像解析AI開発",
    breadcrumb: "画像認識AI開発",
    serviceName: "画像認識AI・画像解析アプリの開発",
    serviceType: "画像認識AI開発、画像解析アプリ開発、マルチモーダルAI組み込み",
    hubLabel: "画像認識AI開発",
  },
  "mvp-development": {
    id: "mvp-development",
    path: "/ai-development/mvp-development",
    source: "mvp_development",
    defaultService: "product",
    title: "MVP開発・新規サービスのWeb開発 | Cyber Knock",
    description: "新サービスの中心機能を一つに絞り、顧客が試せるWebサービスを開発。必要な機能と規模に応じて個別にお見積もり。認証、管理画面、利用計測、運用手順を含む範囲を整理して進めます。",
    h1: "MVP・新規サービス開発",
    breadcrumb: "MVP開発",
    serviceName: "MVP開発・新規サービスのWeb開発",
    serviceType: "MVP開発、新規Webサービス開発",
    hubLabel: "MVP・新規サービス開発",
  },
}

export const specialistSources = specialistPageIds.map((id) => specialistPages[id].source)

export function specialistContactHref(id: SpecialistPageId, service: string = specialistPages[id].defaultService): string {
  return specialistPages[id].path + "?" + new URLSearchParams({ service }).toString() + "#contact"
}

export function specialistMetadata(id: SpecialistPageId) {
  const page = specialistPages[id]
  const url = origin + page.path
  const ogImage = "/images/og/cyberknock-b2b.png"
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: "Cyber Knock",
      type: "website" as const,
      locale: "ja_JP",
      images: [{ url: ogImage, width: 1200, height: 630, alt: page.title }],
    },
    twitter: { card: "summary_large_image" as const, title: page.title, description: page.description, images: [ogImage] },
  }
}

/**
 * WebPage + Service + BreadcrumbList, linked to the existing Organization node.
 * No reviews, ratings or offers that are not visible on the page.
 */
export function specialistJsonLd(id: SpecialistPageId) {
  const page = specialistPages[id]
  const url = origin + page.path
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: page.title,
        description: page.description,
        inLanguage: "ja-JP",
        publisher: { "@id": origin + "/#organization" },
        about: { "@id": url + "#service" },
        breadcrumb: { "@id": url + "#breadcrumb" },
      },
      {
        "@type": "Service",
        "@id": url + "#service",
        name: page.serviceName,
        serviceType: page.serviceType,
        description: page.description,
        url,
        areaServed: "JP",
        provider: { "@id": origin + "/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Cyber Knock", item: origin },
          { "@type": "ListItem", position: 2, name: "AI・新サービス開発", item: origin + "/ai-development" },
          { "@type": "ListItem", position: 3, name: page.breadcrumb, item: url },
        ],
      },
    ],
  }
}
