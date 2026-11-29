import Link from "next/link"
import { ArrowUpRight, ArrowRight, Plus } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContactForm } from "@/components/contact-form"
import { BusinessOrderDemo } from "@/components/business-order-demo"
import { Trajectory } from "@/components/trajectory"
import { businessServices, businessPath } from "@/lib/business-services"
import { services, site } from "@/lib/site"
import { InsightsEntryPoints } from "@/components/insights-entrypoints"
import styles from "./home.module.css"

const automation = businessServices["business-automation"]
const systems = businessServices["business-systems"]
const range = ([low, high]: readonly [number, number]) => `${low}〜${high}万円`

const offerings = [
  { number: "01", kicker: "AI導入", title: "生成AIを、社内で安全に使える状態に", text: "問い合わせの返信案や報告書の下書きなど、部署の仕事に合わせて法人向けAIを設定。入力してよい情報のルールと実習まで整えます。", price: `初期 ${range(automation.offers[0].rangeManYen)}`, href: businessPath("business-automation"), service: "business-automation" },
  { number: "02", kicker: "業務効率化", title: "受発注・見積・報告の転記を減らす", text: "注文メールから台帳への転記や単価の照合など、繰り返す作業を一つ選び、人の確認を残したまま自動化します。", price: `初期 ${range(automation.primary.rangeManYen)}`, href: businessPath("business-automation"), service: "business-automation" },
  { number: "03", kicker: "業務システム開発", title: "部署ごとのExcelを、一つの台帳に", text: "案件・受注・承認の記録をそろえ、誰がいつ更新したかが分かる仕組みへ。既存データの移行と照合まで行います。", price: `初期 ${range(systems.primary.rangeManYen)}`, href: businessPath("business-systems"), service: "business-systems" },
  { number: "04", kicker: "新サービス開発", title: "AIを使った新しいサービスをつくる", text: "お客様に使ってもらうWebサービスやアプリを、中心となる機能に絞って開発。使われ方と、事業として続ける条件を確かめます。", price: "初期 300〜800万円", href: "/ai-development", service: "product" },
] as const

const orderSteps = [
  ["受け取る", "注文メールやPDFから、品番と数量を取り込む"],
  ["照合する", "商品台帳と比べ、単価の違いや未登録の品番は保留する"],
  ["登録する", "担当者が確かめた行だけを、販売管理へ登録する"],
] as const

const applications = [
  ["画像や書類を読み取るAI", "注文書・帳票の読み取り、現場写真による記録や点検"],
  ["文章をつくるAI", "問い合わせへの返信案、日報や報告書の下書き"],
  ["アプリの開発と運用", "顧客向けの新サービス、会員・予約などのアプリ"],
] as const

const process = [
  { title: "話す・整理する", text: "解決したい課題、対象ユーザー、目指す状態を共有。仕様が決まっていなくても構いません。", output: "課題・目的・優先順位" },
  { title: "確かめる・決める", text: "今の道具で足りるかを確認し、対象の業務と納品物、初期費用・継続費を整理します。", output: "検証計画・範囲・見積もり" },
  { title: "つくる・届ける", text: "一部の帳票や業務で試し、確認や差し戻しまで現場で使える形にします。", output: "動く仕組み・操作手順" },
  { title: "使われ方から磨く", text: "入力・確認にかかる時間や手戻り、毎月の利用料を比べ、次に改善する仕事を決めます。", output: "検証結果・次の改善案" },
]
const faqs = [
  ["社内にITやAIに詳しい担当者がいなくても相談できますか？", "はい。今の仕事の流れや困っていることを、普段の言葉でお聞かせください。専門用語に頼らずに選択肢と費用を整理し、導入後の操作説明や運用まで支援します。"],
  ["仕様や予算が決まっていなくても大丈夫ですか？", "はい。解決したい課題や構想からお聞かせください。実現性、最初に検証する範囲、費用・期間を一緒に整理します。フォームの予算欄は任意です。"],
  ["小規模な検証や、開発の一部分だけでも依頼できますか？", "AI機能の検証、設計やコードのレビュー、既存サービスの改善など、必要な範囲でご相談いただけます。担当範囲と成果物は、着手前にすり合わせます。"],
  ["東京以外の会社でも依頼できますか？", "はい。初回のご相談はオンラインで行います。現地での確認が必要な場合の進め方は、ご相談内容を伺ったうえでご案内します。"],
  ["帳票や機密情報は、最初の相談で必要ですか？", "初回フォームへの添付は不要です。まず概要を共有いただき、資料が必要な場合は、利用目的・共有方法・取り扱い条件を確認してからお預かりします。"],
]

export default function Home() {
  return <div className="site-shell"><SiteHeader /><main id="main-content">
    <section className={styles.hero} aria-labelledby="hero-title"><div className={`wrap ${styles.heroGrid}`}>
      <div className={styles.heroCopy}>
        <p className={styles.heroEyebrow}>中小・中堅企業の業務改善・AI導入・システム開発</p>
        <h1 id="hero-title" className={styles.heroTitle}><span>AIとシステムで、</span><span className={styles.heroAccent}>仕事を変える。</span></h1>
        <p className={styles.heroLead}><span className="keep-phrase">受発注・見積・報告やExcel管理の手間を減らす仕組みから、</span><span className="keep-phrase">AIを使った新しいサービスまで。</span></p>
        <p className={styles.heroBody}><span className="keep-phrase">自社でAIアプリを企画・開発・運用してきたエンジニアが、</span>社内にIT担当者がいなくても、課題の整理から導入後の運用まで直接支援します。</p>
        <div className={styles.heroActions}><Link href="#contact" className="button button-primary" data-track="cta_click" data-location="hero">無料で相談する <ArrowUpRight size={20} aria-hidden="true" /></Link><Link href="#services" className="text-link" data-track="cta_click" data-location="hero">支援内容と料金を見る <ArrowRight size={18} aria-hidden="true" /></Link></div>
        <p className={styles.heroNote}>初回相談は無料・オンライン　／　予算や仕様が未定でも構いません</p>
      </div>
      <figure className={styles.heroStage}>
        <div className={styles.stageTop}><span><i aria-hidden="true" />自社で開発・運用中のAIアプリ</span><span className={styles.stageSource}>アプリ実画面・App Store掲載画像</span></div>
        <div className={styles.stageScreens}>
          <div className={styles.stageScreen}><img src="/images/product/pitching-feedback.webp" srcSet="/images/product/pitching-feedback-320.webp 320w, /images/product/pitching-feedback-480.webp 480w, /images/product/pitching-feedback.webp 640w" sizes="(max-width: 600px) 42vw, (max-width: 1100px) 30vw, 250px" alt="AIスポーツトレーナーの実画面：投球動画の分析とAIトレーナーからのフィードバック" width="640" height="1385" fetchPriority="high" /></div>
          <div className={`${styles.stageScreen} ${styles.stageScreenSecond}`}><img src="/images/product/choleste-store-meal-analysis.webp" sizes="(max-width: 600px) 38vw, (max-width: 1100px) 27vw, 226px" alt="コレステAIのApp Store掲載画像：食事の写真をAIが分析し、次の食事のヒントを示す" width="804" height="1748" /></div>
        </div>
        <figcaption className={styles.stageCaption}>
          <span><strong>AIスポーツトレーナー</strong>動画のAI分析　iOS / Android</span>
          <span><strong>コレステAI</strong>食事画像のAI解析　iOS / Web</span>
        </figcaption>
      </figure>
    </div>
    <div className={`wrap ${styles.heroProof}`}><p><span className="mono">01</span>自社AIアプリ2本を企画・開発・運用</p><p><span className="mono">02</span>業務改善から新サービス開発まで一貫対応</p><p><span className="mono">03</span>代表エンジニアが最初の相談から直接担当</p></div></section>

    <section id="services" className={styles.offerSection} aria-labelledby="services-title"><div className="wrap">
      <div className={styles.sectionHead}>
        <div><p className="section-label">支援内容と料金</p><h2 id="services-title" className={styles.sectionTitle}>手作業の効率化から、<span>新サービスの開発まで。</span></h2></div>
        <p className={styles.sectionIntro}>どれに当たるか分からなくても大丈夫です。初回の無料相談で、今の道具で足りるか、どこから始めるかを一緒に整理します。料金はすべて税別の目安です。</p>
      </div>
      <div className={styles.offerGrid}>
        {offerings.map(offer => <article key={offer.number} className={styles.offer}>
          <p className={styles.offerKicker}><span className="mono">{offer.number}</span>{offer.kicker}</p>
          <h3><Link href={offer.href} data-track="cta_click" data-location="inquiry" data-service={offer.service}>{offer.title}<ArrowUpRight size={20} aria-hidden="true" /></Link></h3>
          <p className={styles.offerText}>{offer.text}</p>
          <p className={styles.offerPrice}>{offer.price}</p>
        </article>)}
      </div>
      <div className={styles.offerFoot}>
        <p>運用中のAIの誤答や利用コストを見直したい方へ　<Link href="/ai-development/ai-quality-evaluation" className="subtle-link" data-track="cta_click" data-location="inquiry" data-service="ai-improvement">AIの品質評価 <ArrowRight size={15} aria-hidden="true" /></Link></p>
        <Link href="#contact" className="text-link inquiry-cta" data-track="cta_click" data-location="inquiry">相談内容を送る <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </div></section>

    <section id="example" className={styles.exampleSection} aria-labelledby="example-title"><div className={`wrap ${styles.exampleGrid}`}>
      <div className={styles.exampleCopy}>
        <p className="section-label">業務改善の例</p>
        <h2 id="example-title" className={styles.sectionTitle}>たとえば、<span>注文書の転記なら。</span></h2>
        <p className={styles.exampleLead}>メールやPDFで届く注文を、販売台帳へ手で打ち直している。そんな作業も、三つの工程に分けると、人が確かめるべき行だけが残ります。</p>
        <ol className={styles.exampleSteps}>{orderSteps.map(([label, text], index) => <li key={label}><span className="mono">0{index + 1}</span><div><strong>{label}</strong><p>{text}</p></div></li>)}</ol>
        <p className={styles.exampleNote}>右の実演は架空のデータで動きます。実際の取り込み方法や連携先は、お使いの帳票とシステムを伺って決めます。</p>
        <Link href={businessPath("business-automation")} className="text-link" data-track="cta_click" data-location="inquiry" data-service="business-automation">業務自動化の進め方と料金 <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className={styles.demoFrame}><p className={styles.demoBar}><span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />受注照合デモ</p><BusinessOrderDemo /></div>
    </div></section>

    <section id="case-study" className={styles.productSection} aria-labelledby="case-title"><div className="wrap">
      <div className={styles.sectionHead}>
        <div><p className="section-label">自社プロダクトの実績</p><h2 id="case-title" className={styles.sectionTitle}>AIアプリを、<span>自社でつくり、運用している。</span></h2></div>
        <p className={styles.sectionIntro}>企画からAIの組み込み、アプリの公開、課金、公開後の改善まで。自社プロダクトで積み重ねた判断と技術を、お客様の業務やサービスの開発に生かします。</p>
      </div>

      <article className={styles.product} aria-labelledby="product-sports">
        <div className={styles.productCopy}>
          <p className={styles.productMeta}><span className="mono">PRODUCT 01</span>iOS / Android　公開・運用中</p>
          <h3 id="product-sports">AIスポーツトレーナー</h3>
          <p className={styles.productLead}>撮影した動画から、次の練習につながるフィードバックへ。</p>
          <p>スポーツの動画をAIで分析し、動作の評価と分かりやすい助言を返すアプリです。動作の解析から説明文の生成、課金、公開後の品質・処理コストの改善まで自社で手がけています。</p>
          <ul className={styles.productTags} aria-label="主な技術と担当範囲"><li>動画の動作解析</li><li>生成AIによる解説</li><li>iOS・Android</li><li>クラウド・課金・運用</li></ul>
          <div className={styles.productLinks}><Link href="/cases/ai-sports-trainer" className="button button-primary" data-track="case_study_click" data-location="case_study">開発・運用事例を見る <ArrowUpRight size={20} aria-hidden="true" /></Link><Link href="/demos/ai-sports-trainer" className="text-link" data-track="demo_click" data-location="case_study">実画面デモを見る <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
          <p className={styles.storeLinks}><span>公開アプリを確認</span><a href={site.appStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="app_store">App Store <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a><a href={site.googlePlay} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="google_play">Google Play <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a></p>
        </div>
        <figure className={styles.gallery}>
          <ul aria-label="AIスポーツトレーナーの実画面" tabIndex={0}>
            <li><img src="/images/cases/01-analysis.jpg" alt="投球動画に骨格の動きを重ねて表示する分析画面" width="333" height="720" loading="lazy" decoding="async" /></li>
            <li><img src="/images/product/pitching-feedback-480.webp" alt="分析レポートとAIトレーナーからのフィードバック画面" width="480" height="1039" loading="lazy" decoding="async" /></li>
            <li><img src="/images/product/pitching-score-480.webp" alt="技術・安定性・出力などをレーダーチャートで示す評価画面" width="480" height="1039" loading="lazy" decoding="async" /></li>
          </ul>
          <figcaption>アプリの実画面</figcaption>
        </figure>
      </article>

      <article className={styles.product} aria-labelledby="product-choleste">
        <div className={styles.productCopy}>
          <p className={styles.productMeta}><span className="mono">PRODUCT 02</span>iOS / Web　公開・運用中</p>
          <h3 id="product-choleste">コレステAI</h3>
          <p className={styles.productLead}>食事の写真から、脂質バランスの振り返りへ。</p>
          <p>食事の写真や健康診断の結果をマルチモーダルAIで読み取り、生活習慣の振り返りを支援するアプリです。出力の検証や安全な表現の制御、課金、公開後の集客改善まで自社で続けています。</p>
          <ul className={styles.productTags} aria-label="主な技術と担当範囲"><li>画像のAI解析</li><li>出力の検証と安全設計</li><li>iOS・Web</li><li>課金・集客改善</li></ul>
          <div className={styles.productLinks}><Link href="/ai-development#proof-choleste-ai" className="button button-primary" data-track="case_study_click" data-location="case_study">AI開発での取り組みを見る <ArrowUpRight size={20} aria-hidden="true" /></Link><a href={site.cholesteUrl} target="_blank" rel="noopener" className="text-link">公式サイト <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a></div>
          <p className={styles.storeLinks}><span>公開アプリを確認</span><a href={site.cholesteAppStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="app_store">App Store <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a></p>
        </div>
        <figure className={styles.gallery}>
          <ul aria-label="コレステAIのApp Store掲載画像" tabIndex={0}>
            <li><img src="/images/product/choleste-store-meal-analysis.webp" alt="食事写真をAIで分析し、次の食事のヒントを提案するコレステAIの紹介画像" width="804" height="1748" loading="lazy" decoding="async" /></li>
            <li><img src="/images/product/choleste-store-lipid-report.webp" alt="5項目の食事バランスをレーダーチャートで可視化するコレステAIの紹介画像" width="804" height="1748" loading="lazy" decoding="async" /></li>
            <li><img src="/images/product/choleste-store-lab-history.webp" alt="LDL・HDLなどの検査値を食事と一緒に記録するコレステAIの紹介画像" width="804" height="1748" loading="lazy" decoding="async" /></li>
          </ul>
          <figcaption>App Store掲載画像</figcaption>
        </figure>
      </article>

      <div className={styles.bridge}>
        <div className={styles.bridgeHead}><p className={styles.bridgeLabel}>この技術が生きる場面（例）</p><p>同じ技術を、業種を問わずお客様の仕事に合わせて組み込みます。</p></div>
        <dl className={styles.bridgeList}>{applications.map(([tech, use]) => <div key={tech}><dt>{tech}</dt><dd>{use}</dd></div>)}</dl>
        <Link href="/?service=product#contact" className="text-link case-consult-link" data-track="cta_click" data-location="case_study" data-service="product">同様の開発を相談する <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </div></section>

    <section id="specialist-services" className={styles.specialistSection} aria-labelledby="specialist-title"><div className="wrap">
      <div className={styles.sectionHead}>
        <div><p className="section-label">専門開発</p><h2 id="specialist-title" className={styles.sectionTitle}>技術の判断が要る開発も。</h2></div>
        <p className={styles.sectionIntro}>スポーツ映像のAI分析から、AI機能の品質改善、開発顧問まで。業種を問わず、Web・モバイル開発とAI機能の導入・改善をご相談いただけます。</p>
      </div>
      <div className={styles.specialistGrid}>{services.map(service => <article key={service.id}>
        <p className={styles.offerKicker}><span className="mono">{service.number}</span>{service.audience}</p>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <div className={styles.specialistActions}><Link href={`/?service=${service.id}#contact`} className="text-link" data-track="cta_click" data-location="services" data-service={service.id}>このテーマで相談 <ArrowUpRight size={18} aria-hidden="true" /></Link><Link href={service.link} className="subtle-link">{service.linkText} <ArrowRight size={15} aria-hidden="true" /></Link></div>
      </article>)}</div>
      <div className={styles.industryLinks}>
        <Link href="/sports-dx" data-track="cta_click" data-location="services" data-service="sports-dx"><span>自治体・競技団体・地域スポーツの皆さまへ</span><strong>スポーツDX・AI実証支援</strong><ArrowUpRight size={22} aria-hidden="true" /></Link>
        <Link href="/services/growth-web" data-track="cta_click" data-location="services" data-service="growth-web"><span>民間スポーツスクール・教室運営の皆さまへ</span><strong>体験申込を増やす集客Web（Growth Web）</strong><ArrowUpRight size={22} aria-hidden="true" /></Link>
      </div>
    </div></section>

    <InsightsEntryPoints placement="home" />

    <section id="process" className="section process-section" aria-labelledby="process-title"><div className="wrap"><div className={`${styles.sectionHead} ${styles.processHead}`}><div><p className="section-label">ご相談からの進め方</p><h2 id="process-title" className={styles.sectionTitle}>小さく確かめて、<span>次の判断へ。</span></h2></div><p className={styles.sectionIntro}>いきなり大きなシステムはつくりません。今の道具で足りるかを確かめ、一部の業務で試してから、続ける範囲を一緒に決めます。</p></div><div className="process-grid">{process.map((step,i) => <article key={step.title}><span className="step-number mono">0{i+1}<span aria-hidden="true">↗</span></span><h3>{step.title}</h3><p>{step.text}</p><span className="process-output">{step.output}</span></article>)}</div><div className="process-note"><p><strong>費用と期間は、目的と範囲を整理してから。</strong><br />検証・開発・運用を分け、まず必要な範囲をご提案します。着手前に成果物と条件を確認します。</p><Link href="#contact" className="text-link" data-track="cta_click" data-location="process">構想段階から相談する <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></section>

    <section id="profile" className="section profile-section" aria-labelledby="profile-title"><div className="wrap editorial-grid"><p className="section-label">Cyber Knockについて</p><div className="profile-content"><h2 id="profile-title" className="section-title">事業の話も、実装の話も、同じ相手に。</h2><div className="profile-grid"><div className="founder-card"><Trajectory className="founder-trajectory" /><div className="founder-identity"><p className="section-label">代表 / エンジニア</p><h3>渡辺 晴仁</h3><p className="mono">HARUTO WATANABE</p></div></div><div className="profile-bio"><p>事業会社とデジタルクリエイティブ企業で、Webサービスの開発・改善、スポーツDX、AI・R&D領域のプロダクト開発を経験し、2024年に独立しました。</p><p>現在は、自ら企画・開発したAIアプリ「AIスポーツトレーナー」「コレステAI」を公開・運営。UX設計からAI・アプリ・バックエンドの実装、品質・処理時間・コストの改善まで一貫して取り組んでいます。</p><p>自社プロダクトを自ら育てる経験を生かし、企業の業務改善・システム化、AI導入、新規Web・アプリ開発を支援。事業の目的や優先順位を整理するところから、設計・実装・運用改善まで、代表が直接関わります。</p><div className="profile-actions"><Link href="/cases/ai-sports-trainer" className="text-link" data-track="case_study_click" data-location="profile">開発・運用事例を見る <ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="#contact" className="subtle-link" data-track="cta_click" data-location="profile">開発について相談する <ArrowRight size={16} aria-hidden="true" /></Link></div></div></div><dl className="business-facts"><div><dt>屋号</dt><dd>Cyber Knock（サイバーノック）</dd></div><div><dt>代表者</dt><dd>渡辺 晴仁</dd></div><div><dt>所在地</dt><dd>東京都三鷹市</dd></div><div><dt>事業内容</dt><dd>業務改善・システム化、AI・Web・モバイル開発、開発顧問、自社プロダクト運営</dd></div></dl><Link href="/security" className="text-link">AI品質とデータの取り扱いについて <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></section>

    <section className="section faq-section" aria-labelledby="faq-title"><div className="wrap editorial-grid"><div><p className="section-label">相談する前に</p><h2 id="faq-title" className="section-title">よくあるご質問</h2></div><div className="faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p>{a}</p></details>)}</div></div></section>

    <section id="contact" className="section contact-section" aria-labelledby="contact-title"><div className="wrap contact-grid"><div className="contact-copy"><p className="eyebrow"><span className="signal-dot" /> お問い合わせ</p><h2 id="contact-title" className="section-title">まだ、仕様書がなくても大丈夫。</h2><p>実現したいサービスや、現場で困っていること。<br className="desktop-break" />まずは、その話からお聞かせください。</p><p>初回相談は無料です。帳票や顧客名は不要です。<br className="desktop-break" />まず、時間がかかっている作業を一つ教えてください。</p><div className="contact-assurance"><span>代表が直接確認</span><span>予算・仕様が未定でも可</span></div><Link href="/security" className="subtle-link">データの取り扱い <ArrowUpRight size={16} aria-hidden="true" /></Link></div><ContactForm source="home" /></div></section>
  </main><SiteFooter /></div>
}
