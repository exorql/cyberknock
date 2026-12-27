import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const siteUrl = "https://cyberknock.jp"

export const metadata: Metadata = {
  title: "AI・スポーツ動画データの取り扱いについて | Cyber Knock",
  description:
    "Cyber Knockの実証・受託開発で整理するデータ要件と、AIスポーツトレーナーにおける動画の保存・外部AIの利用・アクセス管理・削除の方針を説明します。",
  alternates: {
    canonical: "/security",
  },
  openGraph: {
    title: "AI・スポーツ動画データの取り扱いについて | Cyber Knock",
    description:
      "Cyber Knockが運営するスポーツAIサービスにおける、データの利用目的・アクセス管理・AIの利用範囲などの考え方を説明します。",
    url: `${siteUrl}/security`,
    siteName: "Cyber Knock",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI・スポーツ動画データの取り扱いについて | Cyber Knock",
    description:
      "Cyber Knockが運営するスポーツAIサービスにおける、データの利用目的・アクセス管理・AIの利用範囲などの考え方を説明します。",
  },
}

/*
 * ============================================================
 * 実装確認済み事項メモ（コードコメント — ページには表示しない）
 * ============================================================
 *
 * 以下は mealier-analysis/functions のソースコード調査に基づく。
 *
 * [確認済] 動画保存先: Firebase Cloud Storage（GCS バッキング）
 * [確認済] 動画保存期間: 無料ユーザーは約1ヶ月で自動削除（scheduledCleanupHandler）
 *          プレミアムユーザーは自動削除の対象外
 * [確認済] 分析結果: Firestore に保存。TTL なし。動画削除時に videoUrl が null 化されるのみ
 * [確認済] 外部AI: Vertex AI Gemini（Google Cloud）。動画ファイル + ユーザーコンテキストを送信
 * [確認済] 学習利用: Vertex AI API 利用。Google の規約上、API 経由の顧客データはモデル学習に使用されない
 * アカウント削除: mealier-pro の AccountSettingsScreen に削除手続きがある（2026-12-27 origin/main 確認）。削除処理の全件・本番稼働保証は別途検証。
 * [確認済] 管理者削除: cleanup-orphans スクリプトで孤立ファイルの一括削除が可能
 * [確認済] 未成年者: 保護者同意の専用フローは未実装。推奨ベース
 * [確認済] インシデント: Slack 通知あり（prompt_injection / rate_limit / app_check_failure 検知）
 *          代表者が直接対応する体制
 *
 * ============================================================
 */

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Cyber Knock",
          item: "https://cyberknock.jp/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "データの取り扱い",
          item: "https://cyberknock.jp/security",
        },
      ],
    },
  ],
}

export default function SecurityPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main-content">
        <section className="document-hero">
          <div className="wrap">
            <p className="eyebrow">データの取り扱い</p>
            <h1 className="page-title">AI・スポーツ動画<span className="keep-phrase">データの</span><br />取り扱いについて。</h1>
            <p className="lead">
              データの利用目的、アクセス管理、AIの利用範囲を明確にしながら、
              サービスを設計・運用することを重視しています。
            </p>
            <div className="info-note">
              <p className="section-label">実証・受託開発をご検討の方へ</p>
              <p>実証・受託開発では、目的・閲覧権限・保存期間・外部AIへ送る範囲を開始前に整理します。</p>
              <p>以下は、自社サービス「AIスポーツトレーナー」を中心とした取り扱い方針です。詳細は同サービスの利用規約・プライバシーポリシーをご確認ください。ご依頼いただく開発では、対象データや運用に合わせて要件を確認します。</p>
              <Link href="/?service=sports-ai#contact" className="text-link">開発時のデータ要件について相談する <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>

        <div className="wrap document-layout">
          <aside className="document-nav">
            <nav aria-label="データの取り扱いの目次">
              <p className="section-label">このページの内容</p>
              <ol>
                <li><a href="#purpose">データの利用目的</a></li>
                <li><a href="#video">動画データの取り扱い</a></li>
                <li><a href="#external-ai">外部AIサービスへの送信</a></li>
                <li><a href="#model-training">AIモデルの学習利用</a></li>
                <li><a href="#access">アクセス管理</a></li>
                <li><a href="#deletion">データの削除</a></li>
                <li><a href="#minors">未成年者について</a></li>
                <li><a href="#limitations">AIによる分析の限界</a></li>
                <li><a href="#contact">お問い合わせ</a></li>
              </ol>
            </nav>
          </aside>
          <article className="prose" aria-label="AIスポーツトレーナーのデータ取り扱い方針">
            <section aria-labelledby="purpose">
              <h2 id="purpose">データの利用目的</h2>
              <p>
                収集するデータは、以下の目的でのみ利用します。
              </p>
              <ul>
                {[
                  "サービスの提供・機能の実現",
                  "AI分析結果の生成・ユーザーへの提示",
                  "サービス品質の確認・改善（不具合調査、分析精度の評価、プロンプト・アルゴリズムの改善等）",
                  "AIモデルの開発・評価・学習（下記の利用条件を満たす場合）",
                  "ユーザーからの問い合わせへの対応",
                ].map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <p>
                AIモデルの開発・評価・学習については、下記の利用条件に従います。動画を広告配信や第三者への販売に利用することはありません。
              </p>
            </section>

            <section aria-labelledby="video">
              <h2 id="video">動画データの取り扱い</h2>
              <p>
                ユーザーがアップロードした動画は、サービス内の分析、再生および関連機能の提供に必要な範囲で処理します。品質改善・AIモデルの開発・評価・学習には、同サービスの利用規約・プライバシーポリシーおよび下記の条件に従って利用する場合があります。動画を第三者に販売することはありません。外部処理の委託については下記をご確認ください。
              </p>
              <p>
                動画はGoogle Cloud上のストレージ（Firebase Cloud Storage）に保存されます。
              </p>
              <ul>
                {[
                  "無料プランのユーザー：アップロードから一定期間（約1か月）経過後に、動画ファイルは自動的に削除されます",
                  "有料プランのユーザー：動画ファイルは自動削除の対象外となり、サービス利用期間中は保存されます",
                ].map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <p>
                動画ファイルが削除された場合も、AI分析結果のテキストデータはサービス上で引き続き閲覧できます。研究・学習用データの保存期間を別途設ける場合は、開始前にその期間・削除条件を明示します。現在の動画保存・削除条件を、研究・学習を理由として変更することはありません。
              </p>
            </section>

            <section aria-labelledby="external-ai">
              <h2 id="external-ai">外部AIサービスへの送信</h2>
              <p>
                AI分析にはGoogle Cloud（Vertex AI）のAPIを利用しています。
                分析時に以下のデータがGoogle Cloudのサーバーに送信されます。
              </p>
              <ul>
                {[
                  "ユーザーがアップロードした動画ファイル",
                  "分析に必要なコンテキスト情報（年齢層、競技種目、分析の目的など）",
                ].map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <p>
                ※ 利用するAIサービスは、サービスの改善に伴い変更される場合があります。変更時には本ページを更新します。
              </p>
            </section>

            <section aria-labelledby="model-training">
              <h2 id="model-training">AIモデルの学習利用</h2>
              <p>
                AIスポーツトレーナーの利用規約第4条・第12条およびプライバシーポリシー第3条・第7条では、分析精度の向上を目的として、動画、姿勢推定情報、動作データ、分析結果等をAIモデルの開発・評価・学習に利用する場合があることを定めています。現時点では一般ユーザーの動画を独自のAIモデルの学習に利用しておらず、利用開始に必要な条件と管理体制を確認しています。
              </p>
              <p>
                実際の研究・学習利用は、データ取得時の利用条件、被写体・撮影者の権利、適用法令およびプラットフォーム規則を確認し、必要な開示・同意等の手続きを行った場合に限ります。保存期間、利用停止・撤回・削除の取り扱いも利用開始前に明示します。従来の条件で取得した動画を、規約や本ページの変更のみを理由に転用することはありません。
              </p>
              <p>
                現在利用しているGoogle Cloud（Vertex AI）のAPIで送信されたデータは、適用されるGoogle Cloudの契約条件に従って処理されます。外部AI事業者自身のモデル学習への提供は、当事業によるモデル開発・学習とは区別し、行いません。
              </p>
            </section>

            <section aria-labelledby="access">
              <h2 id="access">アクセス管理</h2>
              <p>
                ユーザーデータへのアクセスは、サービス運営に必要な範囲に限定しています。
              </p>
              <ul>
                {[
                  "ユーザーの動画・分析結果には、本人のアカウントからのみアクセスできます",
                  "運営側のデータアクセスは、障害対応、ユーザーサポート、適用する利用目的の達成に必要な業務に限定しています",
                  "不正なアクセスやAPIの異常利用は、検知・通知の仕組みを設けています",
                ].map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="deletion">
              <h2 id="deletion">データの削除</h2>
              <p>
                ユーザーのデータ削除については、以下の方法で対応しています。
              </p>
              <ul>
                {[
                  "動画データ：無料プランでは一定期間後に自動削除されます",
                  "アカウントの削除はアプリ内の退会手続きから行えます。退会後のデータはアプリのプライバシーポリシーに従って取り扱います。手続きが難しい場合はお問い合わせフォームからご連絡ください",
                ].map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="minors">
              <h2 id="minors">未成年者について</h2>
              <p>
                本サービスは、スポーツ動画の分析を目的としており、ジュニア選手など未成年者が利用する場合があります。
              </p>
              <p>
                未成年者がサービスを利用する際は、プライバシーポリシー第10条に従い、親権者・保護者の同意が必要です。研究・学習利用については、サービス利用時の同意のみで許諾が確認されたとは扱わず、被写体本人の権利、年齢、必要な保護者の権限・同意等を確認します。確認できない動画は研究・学習の対象としません。
              </p>
            </section>

            <section aria-labelledby="limitations">
              <h2 id="limitations">AIによる分析の限界</h2>
              <p>
                AIによる動画分析は、映像から確認できる範囲に限定した評価を提供するものです。
                以下の点をご理解ください。
              </p>
              <ul>
                {[
                  "映像から確認できない情報（体の内側の状態、感覚、痛みなど）はAIでは判断できません",
                  "撮影角度・画質・動画の長さによっては、正確な分析ができない場合があります",
                  "AIの評価は参考情報として提供するものであり、絶対的な判断を示すものではありません",
                  "競技の指導・トレーニングについては、必要に応じて指導者や専門家に相談することを推奨します",
                ].map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="contact">
              <h2 id="contact">お問い合わせ</h2>
              <p>
                データ取り扱いに関するご質問、データ削除のご依頼、問題が発生した場合のご連絡は、お問い合わせフォームよりご連絡ください。代表者が直接確認し、速やかに対応します。
              </p>
              <p>
                Cyber Knock（代表者：渡辺 晴仁）<br />
                所在地：東京都三鷹市
              </p>

              <p><Link href="/?service=sports-ai#contact" className="button button-primary">データの取り扱いについて相談する <span aria-hidden="true">↗</span></Link></p>
            </section>

            <div className="info-note">
              <p className="section-label">関連ページ</p>
              <ul>
                <li><Link href="/privacy-policy" className="text-link">当ウェブサイトのプライバシーポリシー</Link></li>
                <li><a href="https://florentine-pony-2cf.notion.site/1632ac9c573f802ab463d1e9c950b2c7" className="text-link">AIスポーツトレーナー利用規約</a></li>
                <li><a href="https://florentine-pony-2cf.notion.site/1632ac9c573f805e91e5d6789dfef8cd" className="text-link">AIスポーツトレーナープライバシーポリシー</a></li>
                <li><Link href="/sports-dx" className="text-link">スポーツDX・AI実証支援</Link></li>
                <li><Link href="/cases/ai-sports-trainer" className="text-link">AIスポーツトレーナーの開発・運用事例</Link></li>
              </ul>
            </div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
