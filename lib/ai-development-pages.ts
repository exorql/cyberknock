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
    title: "AIアプリ開発・既存アプリへのAI組み込み | Cyber Knock",
    description: "写真・動画・文章を扱うAI機能を、Web・iOS・Androidアプリへ。自社AIアプリの開発・運用をもとに、結果画面、認証、課金、公開後の改善まで、必要な範囲を設計・実装します。",
    h1: "AIアプリ開発・既存アプリへのAI組み込み",
    breadcrumb: "AIアプリ開発",
    serviceName: "AIアプリ開発・既存アプリへのAI組み込み",
    serviceType: "AIアプリ開発、既存Web・モバイルアプリへのAI機能組み込み",
    hubLabel: "AIアプリ開発",
  },
  "video-analysis": {
    id: "video-analysis",
    path: "/ai-development/video-analysis",
    source: "ai_video_analysis",
    defaultService: "sports-ai",
    title: "動画解析AI開発・姿勢推定・動作解析の受託 | Cyber Knock",
    description: "スマートフォン動画や録画映像を、動作解析・場面抽出・利用者向けレポートへ。自社アプリの実画面を公開。対象映像の検証からWeb・モバイルへの組み込み、公開後の改善まで支援します。",
    h1: "動画解析AI・姿勢推定・動作解析の開発",
    breadcrumb: "動画解析AI開発",
    serviceName: "動画解析AI・姿勢推定・動作解析の開発",
    serviceType: "動画解析AI開発、姿勢推定・骨格推定、動作解析、場面抽出",
    hubLabel: "動画解析AI開発",
  },
  "image-recognition": {
    id: "image-recognition",
    path: "/ai-development/image-recognition",
    source: "ai_image_recognition",
    defaultService: "sports-ai",
    title: "画像認識AI・画像解析アプリの受託開発 | Cyber Knock",
    description: "写真や画像から必要な情報を取り出し、確認・記録・利用者向け結果へつなぐAI機能を開発。実データの検証から、Web・モバイルアプリや既存システムへの組み込みまで支援します。",
    h1: "画像認識AI・画像解析アプリの開発",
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
    description: "新サービスの中心機能を一つに絞り、顧客が試せるWebサービスを開発。参考費用300万〜800万円、標準500万円。認証、管理画面、利用計測、運用手順を含む範囲を整理して進めます。",
    h1: "MVP開発・新規サービスのWeb開発",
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
