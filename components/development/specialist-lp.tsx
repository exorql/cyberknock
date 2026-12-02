import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { specialistContactHref, specialistJsonLd, specialistPages, type SpecialistPageId } from "@/lib/ai-development-pages"
import { developmentStage, practicalityAssessment } from "@/lib/ai-development-pricing"
import styles from "@/app/ai-development/specialist.module.css"

/** Page frame: header/footer consultation links stay on this page's own form. */
export function SpecialistShell({ id, children }: { id: SpecialistPageId; children: ReactNode }) {
  const page = specialistPages[id]
  const contactHref = page.path + "#contact"
  return (
    <div className={styles.root}>
      <SiteHeader consultationHref={contactHref} consultationService={page.defaultService} />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(specialistJsonLd(id)).replace(/</g, "\\u003c") }}
        />
        {children}
      </main>
      <SiteFooter consultationHref={contactHref} consultationService={page.defaultService} />
    </div>
  )
}

type HeroProps = {
  id: SpecialistPageId
  eyebrow: string
  headline: string
  body: string
  primaryLabel: string
  /** Consultation theme for the hero CTA when it differs from the page default (e.g. existing-service integration). */
  primaryService?: string
  secondary: { label: string; href: string; track?: "demo_click" | "case_study_click" | "cta_click" }
  proofLine?: ReactNode
  note: string
  visual: ReactNode
}

/** metadata.h1 is the only H1; the headline is supporting copy. */
export function SpecialistHero({ id, eyebrow, headline, body, primaryLabel, primaryService, secondary, proofLine, note, visual }: HeroProps) {
  const page = specialistPages[id]
  const heroService = primaryService ?? page.defaultService
  return (
    <section className={styles.hero} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <nav className={styles.crumbs} aria-label="パンくずリスト">
          <Link href="/" prefetch={false}>Cyber Knock</Link>
          <span aria-hidden="true">/</span>
          <Link href="/ai-development" prefetch={false}>AI・新サービス開発</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{page.breadcrumb}</span>
        </nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h1 id={`${id}-title`} className={styles.title}>{page.h1}</h1>
            <p className={styles.headline}>{headline}</p>
            <p className={styles.lead}>{body}</p>
            {proofLine && <p className={styles.proofLine}>{proofLine}</p>}
            <div className={styles.actions}>
              <Link
                href={specialistContactHref(id, heroService)}
                prefetch={false}
                className={`button ${styles.primary}`}
                data-track="cta_click"
                data-location="hero"
                data-service={heroService}
              >
                {primaryLabel} <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
              <Link
                href={secondary.href}
                prefetch={false}
                className={`text-link ${styles.secondary}`}
                {...(secondary.track ? { "data-track": secondary.track, "data-location": "hero" } : {})}
              >
                {secondary.label} <ArrowDownRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <p className={styles.note}>{note}</p>
          </div>
          {visual}
        </div>
      </div>
    </section>
  )
}

type SectionProps = {
  id?: string
  code: string
  title: string
  lead?: ReactNode
  tone?: "plain" | "toned" | "dark"
  children: ReactNode
}

export function Section({ id, code, title, lead, tone = "plain", children }: SectionProps) {
  const headingId = (id ?? code.replace(/\W+/g, "-").toLowerCase()) + "-heading"
  const toneClass = tone === "toned" ? styles.toned : tone === "dark" ? styles.dark : ""
  return (
    <section id={id} className={`${styles.section} ${toneClass}`} aria-labelledby={headingId}>
      <div className="wrap">
        <div className={styles.head}>
          <p className={styles.code}>{code}</p>
          <div>
            <h2 id={headingId} className={styles.h2}>{title}</h2>
            {lead && <p className={styles.sectionLead}>{lead}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}

export function CheckList({ items }: { items: readonly (string | { title: string; text: string })[] }) {
  return (
    <ul className={styles.checks}>
      {items.map((item) => {
        const key = typeof item === "string" ? item : item.title
        return (
          <li key={key}>
            <Check size={17} aria-hidden="true" />
            {typeof item === "string" ? <span>{item}</span> : <span><strong>{item.title}</strong><small>{item.text}</small></span>}
          </li>
        )
      })}
    </ul>
  )
}

export type FlowCase = { kicker: string; title: string; rows: readonly (readonly [string, string])[] }

/** Use-case cards describing what happens from input to result. Examples, not delivered client work. */
export function FlowCases({ cases }: { cases: readonly FlowCase[] }) {
  return (
    <div className={styles.grid3}>
      {cases.map((item) => (
        <article className={styles.card} key={item.title}>
          <p className={styles.cardKicker}>{item.kicker}</p>
          <h3>{item.title}</h3>
          <ol className={styles.flow}>
            {item.rows.map(([label, text]) => <li key={label}><span>{label}</span>{text}</li>)}
          </ol>
        </article>
      ))}
    </div>
  )
}

export function ConsultBand({ id, text, label, service }: { id: SpecialistPageId; text: string; label: string; service?: string }) {
  const page = specialistPages[id]
  const selected = service ?? page.defaultService
  return (
    <div className={styles.band}>
      <p>{text}</p>
      <Link
        href={specialistContactHref(id, selected)}
        className="button button-primary"
        data-track="cta_click"
        data-location="content"
        data-service={selected}
      >
        {label} <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  )
}

/**
 * Production development is quoted individually. Optional validation scope stays
 * visible; numerical reference costs live in the linked commercial guides.
 */
export function ImageVideoPricing({ id, factors, validationLabel }: { id: SpecialistPageId; factors: readonly string[]; validationLabel: string }) {
  const page = specialistPages[id]
  const production = developmentStage("production")
  return (
    <>
      <div className={styles.priceLayout}>
        <article className={styles.priceMain}>
          <h3>{production.title}</h3>
          <p className={styles.priceFigure}>{production.price}</p>
          <p className={styles.priceSub}>画面・既存システムとの連携・運用まで、合意した範囲で見積もります。</p>
          <p className={styles.factorLead}>見積もりは、次の条件で大きく変わります。</p>
          <ul className={styles.factors}>
            {factors.map((factor) => <li key={factor}><Check size={16} aria-hidden="true" />{factor}</li>)}
          </ul>
        </article>
        <div className={styles.priceSide}>
          <article className={styles.miniPrice} id="practicality-assessment">
            <h3>事前に確かめる場合：{practicalityAssessment.name}</h3>
            <p>対象と評価範囲を確認したうえで、着手前に見積もりを提示します。</p>
            <p>{practicalityAssessment.scope}</p>
            <details className={styles.assessment}>
              <summary>納品物・ご用意いただくもの・対象外</summary>
              <dl>
                <dt>納品物</dt><dd>{practicalityAssessment.delivery}</dd>
                <dt>ご用意いただくもの</dt><dd>{practicalityAssessment.requirements}</dd>
                <dt>対象外</dt><dd>{practicalityAssessment.exclusions}</dd>
              </dl>
            </details>
            <Link
              href={specialistContactHref(id, page.defaultService)}
              className="subtle-link"
              data-track="cta_click"
              data-location="pricing"
              data-service={page.defaultService}
            >
              {validationLabel} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>
          <article className={styles.miniPrice}>
            <h3>標準条件を外れる検証</h3>
            <p>評価データや比較方式、必要な成果物に応じて、検証範囲と費用を個別にお見積もりします。</p>
          </article>
        </div>
      </div>
      <p className={styles.notice}>
        <strong>検証は必須ではありません。</strong>
        既存の技術で方式と条件が見通せる場合は、検証を挟まず要件定義と実装から進めます。検証費用に商用の画面開発や本番連携は含みません。初回相談・概算見積もりは無料です。
      </p>
    </>
  )
}

export function ProcessSteps({ steps }: { steps: readonly (readonly [string, string])[] }) {
  return (
    <ol className={styles.steps} style={{ ["--steps" as string]: steps.length }}>
      {steps.map(([title, text], index) => (
        <li key={title}>
          <span>STEP {String(index + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  )
}

export function FaqList({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <div className={styles.faq}>
      {faqs.map(({ q, a }) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

export type RelatedLink = { href: string; label: string; note?: string; track?: "insight_click" | "case_study_click" | "demo_click"; guide?: string; external?: boolean }

export function RelatedLinks({ links }: { links: readonly RelatedLink[] }) {
  return (
    <ul className={styles.related}>
      {links.map((link) => {
        const tracking = link.track ? { "data-track": link.track, "data-location": "content", ...(link.guide ? { "data-guide": link.guide } : {}) } : {}
        const body = <><span>{link.label}{link.note && <small>{link.note}</small>}</span><ArrowUpRight size={18} aria-hidden="true" /></>
        return (
          <li key={link.href}>
            {link.external
              ? <a href={link.href} target="_blank" rel="noopener">{body}<span className="sr-only">（新しいタブ）</span></a>
              : <Link href={link.href} {...tracking}>{body}</Link>}
          </li>
        )
      })}
    </ul>
  )
}

type ContactProps = {
  id: SpecialistPageId
  code: string
  heading: string
  lead: string
  points: readonly string[]
}

export function SpecialistContact({ id, code, heading, lead, points }: ContactProps) {
  const page = specialistPages[id]
  return (
    <section id="contact" className={styles.contact} aria-labelledby={`${id}-contact-title`}>
      <div className={`wrap ${styles.contactGrid}`}>
        <div className={styles.contactCopy}>
          <p className={styles.code}>{code}</p>
          <h2 id={`${id}-contact-title`}>{heading}</h2>
          <p>{lead}</p>
          <ul className={styles.contactList}>
            {points.map((point) => <li key={point}><Check size={16} aria-hidden="true" /><span>{point}</span></li>)}
          </ul>
          {id !== "mvp-development" && <div className={styles.consultationScope}>
            <h3>初回は、進める範囲の確認から</h3>
            <p>用途・現在の構成・希望時期をもとに、対応範囲と次の確認事項を文章でお返しします。必要に応じて打ち合わせを設定します。</p>
            <p>個別のデータ検証・コード調査・詳細設計は、実施範囲と費用の合意後に着手します。小さく始める場合も、成果物と検収条件を決めます。</p>
            <Link href="/ai-development?service=advisory#contact" className="subtle-link" data-track="cta_click" data-location="contact" data-service="advisory">実装前の判断を、AI技術顧問として相談する <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>}
          <div className={styles.contactAside}>
            実データの受け渡しが必要になった段階で、NDA（秘密保持契約）、保管・削除の手順と費用を合意します。
            <br />
            <Link href="/security" className="subtle-link">AIの限界とデータの取り扱い <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
        <ContactForm source={page.source} defaultService={page.defaultService} />
      </div>
    </section>
  )
}

export { styles as specialistStyles }
