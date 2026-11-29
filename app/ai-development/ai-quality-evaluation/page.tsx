import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import styles from "../development.module.css"

const path = "/ai-development/ai-quality-evaluation"
const url = "https://cyberknock.jp" + path
const name = "AIの品質評価と公開判断"
const title = "AIの品質評価と公開判断｜精度・処理費用の比較方法 | Cyber Knock"
const description = "AI機能の開発・更新時に、同じデータで精度、誤判定・未判定、再試行を含む処理費用、利用者に届く結果を評価する方法を、自社アプリの開発事例とともに紹介します。"
const ogImage = "/images/og/cyberknock-b2b.png"
const contact = "/ai-development#contact"

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { title, description, url, siteName: "Cyber Knock", locale: "ja_JP", type: "website", images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
}

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name, url, description, inLanguage: "ja",
  publisher: { "@id": "https://cyberknock.jp/#organization" },
}

export default function QualityEvaluationPage() {
  return (
    <div className={styles.root}>
      <SiteHeader consultationHref={contact} />
      <main id="main-content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <header className={styles.hero}>
          <div className={`wrap ${styles.heroLayout}`}>
            <div className={styles.heroCopy}>
              <nav aria-label="パンくず"><Link className={styles.eyebrow} href="/ai-development">法人向けAI開発へ</Link></nav>
              <h1 className={styles.heroTitle}>{name}</h1>
              <p className={styles.heroLead}>AI機能を開発・更新するとき、利用者に届く結果の品質と処理費用をどう確認するか。自社アプリの開発・運用で実践してきた評価方法を紹介します。</p>
              <div className={styles.heroActions}>
                <Link href="/ai-development" className={`button ${styles.primary}`} data-track="cta_click" data-location="hero">AI・アプリ開発の支援内容を見る</Link>
              </div>
            </div>
            <aside className={styles.heroProofStage} aria-labelledby="review-example">
              <p className={styles.stageTop}>AIスポーツトレーナーの検証記録</p>
              <h2 id="review-example" className={styles.reviewExampleTitle}>AIの応答成功と、業務で使える結果を分けて評価</h2>
              <p className={styles.heroLead}>開発中の候補を、出力の構造、保存・画面表示、映像に即した内容の順に検証。未解決の問題を明確にし、当時の候補版は公開を見送りました。</p>
              <div className={styles.heroActions}>
                <Link className={`text-link ${styles.secondary}`} href="/cases/ai-sports-trainer#quality-evaluation" data-track="case_study_click" data-location="hero">評価条件と判断の根拠を読む <span aria-hidden="true">→</span></Link>
              </div>
            </aside>
          </div>
        </header>
        <div className="wrap document-layout">
          <nav className="document-nav" aria-label="ページ内目次">
            <p className="section-label">AI開発・評価ガイド</p>
            <ol>
              <li><a href="#comparison">現行版と候補版の比較方法</a></li>
              <li><a href="#scope">比較に必要なデータと判断材料</a></li>
              <li><a href="#consult">開発・技術検証について</a></li>
            </ol>
          </nav>
          <article className="prose">
            <section aria-labelledby="comparison">
              <h2 id="comparison">更新の可否を決める、3つの問い</h2>
              <h3>どの入力で結果が変わったか</h3>
              <p>同じ画像や動画を両方の版で処理し、担当者の正解判定と突き合わせます。以前は正しかったのに誤った例、見逃した例、判定を保留できた例を入力条件ごとに並べます。重大な見逃しが増えた条件は、平均値が良くなっても採用前に確認できます。</p>
              <h3>応答が利用者の手元に届いたか</h3>
              <p>API応答、形式チェック、保存、画面表示、業務上の合格を順に照合します。各段階の件数と追跡に必要なログが欠けている箇所を示し、修正・追加計測の順序を決めます。</p>
              <p><Link href="/cases/ai-sports-trainer#quality-evaluation" data-track="case_study_click" data-location="content">自社アプリでの品質評価と公開判断の事例</Link></p>
              <h3>使える結果を1件届ける費用はいくらか</h3>
              <p>失敗・再試行を含む全呼び出しの推論費を、合意した基準を満たして利用者に届いた件数で割ります。利用可能件数がゼロ、または到達を確認できない場合は単価を算定できません。請求額、料金表による推計、未計測を区別して報告します。</p>
            </section>
            <section aria-labelledby="scope">
              <h2 id="scope">比較に必要なデータと判断材料</h2>
              <p>AIを組み込むシステムでは、評価条件を揃え、変更前後の違いを再現できることが大切です。次の項目は開発・検証時の確認例です。</p>
              <ul>
                <li><strong>必要なデータ</strong>　利用許諾のある代表入力、担当者の正解判定、現行版と変更案、取得できる処理ログ。入力と結果を対応づけ、共有方法と保持期間を決めます。</li>
                <li><strong>比較の範囲</strong>　用途・入力条件・評価基準・比較対象の版を固定し、代表例と失敗しやすい例の双方を用意します。</li>
                <li><strong>判断材料</strong>　条件と版を明記した比較表、重大な失敗例、品質・原価・待ち時間の差、採用・条件付き採用・見送りの理由を記録します。</li>
              </ul>
              <p>新しい画像・動画AIの実用性を検証する場合は、<Link href="/ai-development#standard-offers">画像・動画AI実用性判定（60万円・税別）</Link>の対象をご確認ください。</p>
            </section>
            <section className="info-note" aria-labelledby="consult">
              <h2 id="consult">AI機能の開発・技術検証について</h2>
              <p>品質評価は、当社が担当するAI機能開発・技術検証の一環として行います。評価のみの月額サービスは提供していません。</p>
              <p><Link href="/ai-development#pricing" className="button button-primary" data-track="cta_click" data-location="content">開発の支援範囲と参考料金を見る</Link></p>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
