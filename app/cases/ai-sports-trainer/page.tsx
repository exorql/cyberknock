import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CaseStudyContent } from "./content"

const siteUrl = "https://cyberknock.jp"
const title = "AIスポーツトレーナー 開発・運用事例 | スポーツAI・動画分析 | Cyber Knock"
const description =
  "AIスポーツトレーナーの開発・運用事例。動画の受付から姿勢推定・マルチモーダルAI・個別フィードバックまでの処理設計、品質評価と回帰の確認、処理時間と推論原価、会員認証・課金・利用計測を紹介します。"
const ogImage = "/images/og/ai-sports-trainer-demo.png"

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/cases/ai-sports-trainer",
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/cases/ai-sports-trainer`,
    siteName: "Cyber Knock",
    type: "website",
    locale: "ja_JP",
    images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
}

export default function CaseStudyPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <CaseStudyContent />
      <SiteFooter />
    </div>
  )
}
