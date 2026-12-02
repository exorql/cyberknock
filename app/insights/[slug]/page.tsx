import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { findInsight, insights } from "@/lib/b2b-insights"
import { consultationForGuide, isDevelopmentSource } from "@/lib/b2b-inquiry"
import styles from "../insights.module.css"

const origin = "https://cyberknock.jp"
type Props = { params: Promise<{ slug: string }> }

/** Explicit related guides first; otherwise guides that lead to the same consultation family. */
function relatedGuidesFor(slug: string) {
  const article = findInsight(slug)
  const explicit = (article?.relatedSlugs ?? []).map(findInsight).filter((item): item is NonNullable<typeof item> => Boolean(item) && item?.slug !== slug)
  if (explicit.length) return explicit
  const development = isDevelopmentSource(consultationForGuide(slug).source)
  return insights.filter(other => other.slug !== slug && isDevelopmentSource(consultationForGuide(other.slug).source) === development).slice(0, 4)
}

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = findInsight(slug)
  if (!article) return { title: "記事が見つかりません | Cyber Knock", robots: { index: false } }
  const url = `/insights/${slug}`
  const fullTitle = `${article.title} | Cyber Knock`
  return {
    title: fullTitle,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: fullTitle,
      description: article.description,
      url: origin + url,
      siteName: "Cyber Knock",
      locale: "ja_JP",
      modifiedTime: article.updatedAt,
      images: [{ url: "/images/og/cyberknock-b2b.png", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: article.description,
      images: ["/images/og/cyberknock-b2b.png"],
    },
  }
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params
  const article = findInsight(slug)
  if (!article) notFound()
  const consultation = consultationForGuide(article.slug)
  const relatedGuides = relatedGuidesFor(article.slug)
  // "Main｜Sub" titles render the sub-title on its own line instead of wrapping at the bar.
  const [titleMain, titleSub] = article.title.split("｜")
  const url = `${origin}/insights/${article.slug}`
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Article",
      headline: article.title, description: article.description, inLanguage: "ja-JP", mainEntityOfPage: url,
      ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
      author: { "@type": "Organization", name: "Cyber Knock", url: origin },
      publisher: { "@type": "Organization", name: "Cyber Knock", url: origin },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Cyber Knock", item: origin },
        { "@type": "ListItem", position: 2, name: "業務改善・開発ガイド", item: origin + "/insights" },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: article.faqs.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ]

  return (
    <div className={styles.root}>
      <SiteHeader consultationHref={consultation.href} consultationService={consultation.service} />
      <main id="main-content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <header className={styles.articleHero}>
          <div className="wrap">
            <nav className={styles.breadcrumb} aria-label="パンくずリスト">
              <Link href="/">Cyber Knock</Link><span aria-hidden="true">/</span>
              <Link href="/insights">業務改善・開発ガイド</Link><span aria-hidden="true">/</span>
              <span aria-current="page">この記事</span>
            </nav>
            <p className={styles.eyebrow}>{article.eyebrow}</p>
            <h1>{titleMain}{titleSub && <span className={styles.titleSub}>{titleSub}</span>}</h1>
            <p className={styles.lead}>{article.lead}</p>
            <p className={styles.updated}>
              対象：{isDevelopmentSource(consultation.source) ? "AI開発・新サービス開発の発注を検討する事業責任者・担当者" : "経営者・業務改善の担当者"}
              {article.updatedAt && <span className={styles.updatedTime}>最終更新：<time dateTime={article.updatedAt}>{article.updatedAt.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$1年$2月$3日")}</time></span>}
            </p>
          </div>
        </header>

        <div className={`wrap ${styles.articleGrid}`}>
          <aside className={styles.side}>
            <nav aria-label="記事内目次">
              <p className={styles.sideTitle}>この記事の内容</p>
              {article.sections.map((section, index) => (
                <a href={`#section-${index + 1}`} key={section.heading}>{section.heading}</a>
              ))}
              <a href="#common-questions">よくある質問</a>
            </nav>
            <div className={styles.sideContact}>
              <p>開発できるか、まず確かめたい方へ</p>
              <Link href={consultation.href} data-track="cta_click" data-location="content" data-guide={consultation.guide} data-service={consultation.service}>{consultation.cta} <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link href={consultation.path} style={{ marginTop: 8, fontSize: 12 }}>関連サービスと料金を見る <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </aside>

          <article className={styles.articleBody}>
            <section className={styles.summary} aria-labelledby="summary-heading">
              <p className={styles.summaryLabel}>KEY TAKEAWAYS</p>
              <h2 id="summary-heading">最初に押さえたいこと</h2>
              <ul>{article.summary.map(value => <li key={value}><CheckCircle2 size={19} aria-hidden="true" />{value}</li>)}</ul>
            </section>
            {(article.slug === "ai-poc-process-evaluation" || article.slug === "ai-video-analysis-poc-cost" || article.slug === "ai-video-analysis-development-request") && (
              <section className={styles.related} aria-labelledby="poc-request-template-heading">
                <p className={styles.relatedOverline}>FREE RESOURCE / 見積依頼の準備</p>
                <h2 id="poc-request-template-heading">PoCの検証条件を整理できるシート</h2>
                <p>対象映像・評価指標・成功条件・納品物を1枚の記入項目にまとめました。
                  発注前の整理や、複数社への見積依頼にそのまま使えます。機密動画のアップロードは不要です。</p>
                <a href="/templates/ai-video-poc-request-template.txt" download="cyberknock-ai-video-poc-request-template.txt">
                  AI動画解析・PoCの要件整理シートを保存（TXT） <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </section>
            )}

            {article.sections.map((section, index) => (
              <section className={styles.bodySection} aria-labelledby={`section-title-${index + 1}`} id={`section-${index + 1}`} key={section.heading}>
                <h2 id={`section-title-${index + 1}`}>{section.heading}</h2>
                {section.paragraphs.map(p => <p key={p}>{p}</p>)}
                {section.figure && (
                  <figure className={styles.articleFigure}>
                    <picture>
                      <source media="(max-width: 1100px)" srcSet={section.figure.mobile.src} width={section.figure.mobile.width} height={section.figure.mobile.height} />
                      <img src={section.figure.src} width={section.figure.width} height={section.figure.height} alt={section.figure.alt} loading="lazy" decoding="async" />
                    </picture>
                    <figcaption>{section.figure.caption}</figcaption>
                  </figure>
                )}
                {section.table && (
                  <div className={styles.tableScroll} tabIndex={0} role="region" aria-label={`${section.heading}の比較表`}>
                    <table>
                      <thead><tr>{section.table.headings.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
                      <tbody>{section.table.rows.map(row => <tr key={row[0]}>{row.map((value,i) => <td key={i}>{value}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
                {section.bullets && <ul className={styles.checklist}>{section.bullets.map(value => <li key={value}>{value}</li>)}</ul>}
                {section.link && <Link className={styles.sectionLink} href={section.link.href} {...(section.link.href.includes("#contact") ? { "data-track": "cta_click", "data-location": "content", "data-guide": consultation.guide, "data-service": consultation.service } : section.link.href.startsWith("/insights/") ? { "data-track": "insight_click", "data-location": "content", "data-guide": section.link.href.slice("/insights/".length) } : {})}>{section.link.label}</Link>}
              </section>
            ))}

            {article.slug === "ai-poc-process-evaluation" && (
              <section className={styles.related} aria-labelledby="production-evaluation-heading">
                <p className={styles.relatedOverline}>AFTER RELEASE / 運用中のAI機能</p>
                <h2 id="production-evaluation-heading">公開済みAIの精度・原価を改善するときは</h2>
                <p>モデルやプロンプトを更新する前に、現行方式と改善案を同じ評価データ・同じ採点基準で比較します。正解と照合できる項目、誤答や保留の内訳、1件当たりの処理費用と人による確認時間を分けて確認すると、変更の採否を判断しやすくなります。</p>
                <p>開発・改修の際は、こうした評価を実装と受入条件に組み込みます。自社アプリの事例を交えた評価方法も紹介しています。</p>
                <Link href="/ai-development/ai-quality-evaluation">AIの品質評価と公開判断の考え方を読む <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </section>
            )}

            <section id="common-questions" className={styles.bodySection} aria-labelledby="faq-title">
              <h2 id="faq-title">よくある質問</h2>
              <div className={styles.faqs}>{article.faqs.map(({ question, answer }) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}</div>
            </section>

            {(article.sources?.length || article.basisNote) && (
              <section className={styles.bodySection} aria-labelledby="sources-title">
                <h2 id="sources-title">参照した資料と数値の扱い</h2>
                {article.basisNote && <p>{article.basisNote}</p>}
                {article.sources && (
                  <ul className={`${styles.checklist} ${styles.sourceList}`}>
                    {article.sources.map(source => (
                      <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<span className="sr-only">（新しいタブ）</span></a>（{source.retrieved.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$1年$2月$3日")}取得）：{source.note}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            <section className={styles.related} aria-labelledby="more-guides-title">
              <p className={styles.relatedOverline}>RELATED GUIDES</p>
              <h2 id="more-guides-title">次に読む発注ガイド</h2>
              <p>業務改善・システム化から専門AI開発まで、発注前の判断材料をまとめました。</p>
              {relatedGuides.map(other => (
                <Link key={other.slug} href={"/insights/" + other.slug} data-track="insight_click" data-location="content" data-guide={other.slug}>
                  {other.title}<ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </section>
            <section className={styles.related} aria-labelledby="related-title">
              <p className={styles.relatedOverline}>FURTHER READING</p>
              <h2 id="related-title">関連するサービスと実績</h2>
              <p>関連する支援内容と、開発・運用の判断材料をご案内します。未契約の個別案件を実績として紹介することはありません。</p>
              {article.relatedResources.map(item => <Link key={item.href} href={item.href} {...(item.href.startsWith("/demos/") ? { "data-track": "demo_click", "data-location": "content" } : {})}>{item.label}<ArrowUpRight size={18} aria-hidden="true" /></Link>)}
              <Link href="/insights">業務改善・開発ガイドの一覧へ<ArrowLeft size={18} aria-hidden="true" /></Link>
            </section>
          </article>
        </div>

        <section className={styles.contactStrip} aria-labelledby="insight-contact-heading">
          <div className={`wrap ${styles.contactInner}`}>
            <div>
              <p className={styles.eyebrow}>NEXT STEP</p>
              <h2 id="insight-contact-heading">{consultation.heading}</h2>
              <p>{consultation.lead}</p>
            </div>
            <Link className="button" href={consultation.href} data-track="cta_click" data-location="content" data-guide={consultation.guide} data-service={consultation.service}>{consultation.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter consultationHref={consultation.href} consultationService={consultation.service} />
    </div>
  )
}
