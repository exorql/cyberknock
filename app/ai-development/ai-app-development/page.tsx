import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import {
  CheckList,
  ConsultBand,
  FaqList,
  FlowCases,
  ProcessSteps,
  RelatedLinks,
  Section,
  SpecialistContact,
  SpecialistHero,
  SpecialistShell,
  specialistStyles as styles,
} from "@/components/development/specialist-lp"
import { specialistContactHref, specialistMetadata } from "@/lib/ai-development-pages"
import { developmentStage, mvpPlan, practicalityAssessment, pricingDisclaimer } from "@/lib/ai-development-pricing"
import { site } from "@/lib/site"

const id = "ai-app-development" as const

export const metadata: Metadata = specialistMetadata(id)

const useCases = [
  {
    kicker: "PHOTO",
    title: "写真から内容を整理し、記録に残す",
    rows: [
      ["入力", "利用者がスマートフォンで写真を撮る"],
      ["AI", "写っている内容を読み取り、項目ごとに整理する"],
      ["確認", "利用者が結果を見て、必要なら修正する"],
      ["結果", "履歴に保存し、あとから見返せる"],
    ],
  },
  {
    kicker: "VIDEO",
    title: "動画の動きを解析し、次の行動を示す",
    rows: [
      ["入力", "撮影した動画をアップロードする"],
      ["AI", "動きや場面を解析し、要点をまとめる"],
      ["確認", "解析できない動画は理由と撮り直し方を返す"],
      ["結果", "結果と改善のヒントを画面に表示する"],
    ],
  },
  {
    kicker: "TEXT",
    title: "既存のアプリに、相談・提案の機能を加える",
    rows: [
      ["入力", "利用者がアプリ内で質問や状況を入力する"],
      ["AI", "登録済みの情報を参照して回答案をつくる"],
      ["確認", "根拠が足りない場合は人の対応へ回す"],
      ["結果", "回答や提案を返し、やり取りを記録する"],
    ],
  },
] as const

const deliverables = [
  { title: "入力画面と、受け付けるデータの条件", text: "写真・動画・文章のどれを、どの形式と大きさで受け付けるかを決め、条件外の入力を画面で案内します。" },
  { title: "処理中の表示、再試行、結果が出ないときの案内", text: "AIの処理には時間がかかることがあります。待ち時間の表示、失敗時の再試行、解析できない理由の伝え方まで設計します。" },
  { title: "結果の表示、確認・修正、履歴の保存", text: "AIの出力をそのまま出さず、利用者が理解できる形に整えます。修正できる項目と、保存して見返せる範囲を決めます。" },
  { title: "ログイン、権限、管理画面、課金の必要な範囲", text: "誰が使い、運営者が何を管理するかに合わせて実装します。課金が必要か、どの決済を使うかは開始前に確認します。" },
  { title: "公開手順、利用計測、問い合わせ対応の分担", text: "ストア申請やWeb公開、利用状況の計測、公開後の問い合わせと保守をどちらが担うかを合意して引き渡します。" },
] as const

const qualityChecks = [
  { title: "入力のばらつき", text: "暗い写真、ぶれた動画、想定外の内容が来たときに、どの結果を返すかを確認します。" },
  { title: "誤った結果の扱い", text: "どの誤りが許容できないかを先に決め、確信が持てない結果は保留や人の確認へ回します。" },
  { title: "待ち時間", text: "利用者が待てる時間を決め、処理を分ける、先に受付だけ返すなどの構成を選びます。" },
  { title: "1回あたりの処理費用", text: "AIの利用料に、失敗時の再処理や保存の費用を含めて見込み、料金プランや利用回数の上限を検討します。" },
] as const

const steps = [
  ["概要の相談（無料）", "使う人、入力するもの、返したい結果、公開先を伺い、作る範囲の見通しをお伝えします。"],
  ["範囲と見積もりの合意", "中心となる機能、含める画面と運用、別途になる項目を整理し、費用と進め方を合意します。"],
  ["必要な場合だけ検証", "データによって結果が大きく変わる部分に限り、有償で使える条件を先に確かめます。"],
  ["実装と受入確認", "画面・AI処理・管理機能を実装し、合意した受入条件で動作と結果を確認します。"],
  ["公開と改善", "公開手順を整え、利用状況と費用を見ながら、必要な改修を個別に見積もります。"],
] as const

const faqs = [
  { q: "AIアプリのアイデアだけでも相談できますか？", a: "はい。利用する人と、解決したいことから整理します。最初に作る中心機能、確認したい利用行動、公開先を決め、開発範囲と概算をご案内します。" },
  { q: "既存のアプリにAI機能だけを追加できますか？", a: "ご相談いただけます。既存の画面や認証をどちらが担当するか、AIへ送れるデータ、結果の保存先、失敗時の表示を確認して見積もります。現行コードの詳細調査が必要な場合は、先に調査範囲と費用を合意します。" },
  { q: "WebとiOS・Androidの両方を作れますか？", a: "対応しています。最初からすべてを公開するか、Webや片方のOSで試すかを用途と予算で決めます。標準500万円のMVPは中心機能1つのWebが対象で、両OSのアプリは別途見積もります。" },
  { q: "AIの精度が心配です。必ずPoCが必要ですか？", a: "必須ではありません。既存技術で方式と条件が見通せる場合は実装から進めます。データによって結果が大きく変わる部分は、有償検証で使える条件を先に確認します。どちらの場合も、公開前の受入条件を合意します。" },
  { q: "公開した後の費用と対応はどうなりますか？", a: "AIやクラウドの利用料、保守、追加開発、問い合わせ対応を分けて決めます。想定利用量から費用を確認し、公開後も必要な機能改修や運用改善を個別に見積もります。" },
] as const

export default function AiAppDevelopmentPage() {
  const mvp = developmentStage("mvp")
  const production = developmentStage("production")
  return (
    <SpecialistShell id={id}>
      <SpecialistHero
        id={id}
        eyebrow="AI APP DEVELOPMENT"
        headline="AIでできることを、使われるアプリに。"
        body="写真や動画の解析、個別の説明や提案を、利用者が使える画面へ。自社AIアプリを企画・公開・運用してきた経験をもとに、Web・iOS・Androidの開発と、公開後の改善を支援します。"
        primaryLabel="AIアプリの開発範囲と費用を相談する"
        secondary={{ label: "実際のアプリ画面を見る", href: "#proof" }}
        proofLine={<><span>公開・運用中の自社プロダクト：</span><strong>AIスポーツトレーナー、</strong><strong>コレステAI</strong></>}
        note="仕様が未定でも相談できます。初回に機密データを送る必要はありません。"
        visual={
          <figure className={styles.stage} aria-label="自社AIアプリの画面">
            <div className={styles.stageHead}><span>FIRST-PARTY PRODUCTS</span><strong>自社企画・開発・運用</strong></div>
            <div className={styles.shots} style={{ ["--shots" as string]: 3 }}>
              <figure className={styles.shot}>
                <img src="/images/cases/01-analysis.jpg" width={333} height={720} loading="lazy" decoding="async" alt="投球映像上に姿勢情報を重ねたAIスポーツトレーナーの解析画面" />
                <figcaption>動画の解析</figcaption>
              </figure>
              <figure className={styles.shot}>
                <img
                  src="/images/product/pitching-feedback.webp"
                  srcSet="/images/product/pitching-feedback-320.webp 320w, /images/product/pitching-feedback-480.webp 480w, /images/product/pitching-feedback.webp 640w"
                  sizes="(max-width: 600px) 30vw, (max-width: 900px) 20vw, 170px"
                  width={640}
                  height={1385}
                  loading="lazy"
                  decoding="async"
                  alt="動画の解析結果と改善ポイントを表示したAIスポーツトレーナーの画面"
                />
                <figcaption>結果と改善点</figcaption>
              </figure>
              <figure className={styles.shot}>
                <img src="/images/product/choleste-store-meal-analysis.webp" srcSet="/images/product/choleste-store-meal-analysis-400.webp 400w, /images/product/choleste-store-meal-analysis.webp 804w" sizes="(max-width: 600px) 45vw, 200px" width={804} height={1748} loading="lazy" decoding="async" alt="食事写真の分析例を紹介するコレステAIのApp Store掲載画像" />
                <figcaption>写真の分析例</figcaption>
              </figure>
            </div>
            <figcaption className={styles.stageCaption}>
              <strong>左2点：AIスポーツトレーナーの実画面／右：コレステAIのApp Store掲載画像</strong>
              画面内のスコアや角度は表示例であり、認識精度を示す数値ではありません。
            </figcaption>
          </figure>
        }
      />

      <Section
        id="use-cases"
        code="01 / USE CASES"
        title="つくりたい体験から、ご相談ください"
        lead="技術の名前から決める必要はありません。利用者が何を入力し、どんな結果を受け取るかが分かれば、必要な機能と開発範囲を整理できます。"
      >
        <FlowCases cases={useCases} />
        <p className={styles.caption}>上記は開発に対応できる構成の例です。顧客への導入実績として掲載しているものではありません。</p>
      </Section>

      <Section
        id="proof"
        code="02 / OUR PRODUCTS"
        title="公開中のアプリで、実装を確かめられます"
        lead="受託案件の非公開情報ではなく、自社で企画・開発し、公開後も運用している2つのアプリです。実際の画面と公開ストアで、AIの結果を利用者に届ける形を確かめられます。"
        tone="toned"
      >
        <article className={styles.proof}>
          <div>
            <div className={styles.proofTop}><span>PRODUCT 01 / 動画 → 解析 → フィードバック</span><small>iOS・Android 公開中</small></div>
            <h3>AIスポーツトレーナー</h3>
            <div className={styles.prose}>
              <p>スマートフォンで撮影した動画から動作を解析し、結果の説明と練習の提案までをアプリで届けています。画面、クラウド、AI処理、課金、公開後の改善までを自社で担当しています。</p>
              <p>解析できない動画の扱い、出力の検査、待ち時間とAIの利用料の見直しなど、公開して初めて分かる課題にも取り組んでいます。</p>
            </div>
            <div className={styles.linkStack}>
              <Link className="text-link" href="/cases/ai-sports-trainer" data-track="case_study_click" data-location="case_study">開発・運用事例を読む <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link className="text-link" href="/demos/ai-sports-trainer" data-track="demo_click" data-location="case_study">動画解析から画面表示までの実デモ <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <div className={styles.storeRow}>
                <a href={site.appStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="app_store">App Store <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
                <a href={site.googlePlay} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="google_play">Google Play <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
              </div>
            </div>
          </div>
          <ul className={styles.proofMedia}>
            <li><figure><img src="/images/product/pitching-feedback-480.webp" width={480} height={1039} loading="lazy" decoding="async" alt="動画の解析結果と改善ポイントを表示したAIスポーツトレーナーの画面" /><figcaption>分析レポートとフィードバックの表示例</figcaption></figure></li>
            <li><figure><img src="/images/cases/03-training.png" width={333} height={720} loading="lazy" decoding="async" alt="AIスポーツトレーナーの練習メニュー提案画面" /><figcaption>練習提案の画面</figcaption></figure></li>
          </ul>
        </article>
        <article className={styles.proof}>
          <div>
            <div className={styles.proofTop}><span>PRODUCT 02 / 写真 → 整理 → 記録・振り返り</span><small>iOS・Web 公開中</small></div>
            <h3>コレステAI</h3>
            <div className={styles.prose}>
              <p>食事の写真や健康診断の数値を扱い、食事と生活習慣の振り返りを支援するアプリです。画像と数値の入力を整理して保存し、利用者が見返せる形にしています。</p>
              <p>出力の形式の検査、医療行為に踏み込まない表現の制御、サブスクリプション課金、公開後の改善までを自社で運用しています。診断や治療の効果を示すものではありません。</p>
            </div>
            <div className={styles.linkStack}>
              <a className="text-link" href={site.cholesteUrl} target="_blank" rel="noopener">コレステAI公式サイト <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
              <div className={styles.storeRow}>
                <a href={site.cholesteAppStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="app_store">App Store <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
              </div>
            </div>
          </div>
          <ul className={styles.proofMedia} style={{ ["--cols" as string]: 2 }}>
            <li><figure><img src="/images/product/choleste-store-lipid-report.webp" srcSet="/images/product/choleste-store-lipid-report-400.webp 400w, /images/product/choleste-store-lipid-report.webp 804w" sizes="(max-width: 600px) 45vw, 200px" width={804} height={1748} loading="lazy" decoding="async" alt="コレステAIの脂質レポートを紹介するApp Store掲載画像" /><figcaption>App Store掲載画像・分析例</figcaption></figure></li>
            <li><figure><img src="/images/product/choleste-store-lab-history.webp" srcSet="/images/product/choleste-store-lab-history-400.webp 400w, /images/product/choleste-store-lab-history.webp 804w" sizes="(max-width: 600px) 45vw, 200px" width={804} height={1748} loading="lazy" decoding="async" alt="コレステAIの検査履歴を紹介するApp Store掲載画像" /><figcaption>App Store掲載画像・履歴例</figcaption></figure></li>
          </ul>
        </article>
        <ConsultBand id={id} text="同じように、AIの結果を利用者へ届けるアプリを検討していますか。" label="開発範囲を相談する" />
      </Section>

      <Section
        id="deliverables"
        code="03 / DELIVERABLES"
        title="AIの結果を、利用者が使える状態まで整えます"
        lead="AIの機能が動くことと、利用者が迷わず使えることは別の課題です。入力から結果の確認、運用までの必要な範囲を開発します。"
      >
        <CheckList items={deliverables} />
      </Section>

      <Section
        id="integration"
        code="04 / NEW OR EXISTING"
        title="新規開発と、既存アプリへの追加に対応します"
        tone="toned"
      >
        <div className={styles.grid2}>
          <article className={styles.card}>
            <p className={styles.cardKicker}>NEW SERVICE</p>
            <h3>新しいAIアプリを作る</h3>
            <p>最初に届けたい価値を一つに絞り、入力から結果の確認、ログイン、管理画面、公開までを設計・実装します。Webから始めるか、iOS・Androidも同時に作るかは、使われ方と予算で決めます。</p>
            <div className={styles.cardFoot}><Link className="subtle-link" href="/ai-development/mvp-development">新サービスのMVP開発を見る <ArrowRight size={15} aria-hidden="true" /></Link></div>
          </article>
          <article className={styles.card}>
            <p className={styles.cardKicker}>EXISTING APP</p>
            <h3>今のアプリにAI機能を加える</h3>
            <p>既存の画面と会員情報を活かし、AIの処理と結果の表示を追加します。AIへ送ってよいデータ、結果の保存先、失敗したときの表示、画面と認証をどちらが担当するかを先に決めて見積もります。</p>
            <p>現行のコードや構成を詳しく調べる必要がある場合は、調査の範囲と費用を先に合意します。</p>
            <div className={styles.cardFoot}>
              <Link className="subtle-link" href={specialistContactHref(id, "ai-improvement")} data-track="cta_click" data-location="content" data-service="ai-improvement">既存アプリへのAI追加を相談する <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </Section>

      <Section
        id="quality"
        code="05 / BEFORE RELEASE"
        title="公開する前に、使える条件を確かめます"
        lead="品質の確認は、別売りの評価サービスではなく開発の工程に含めます。合意したデータと受入条件で、結果を出せないときの画面まで確認します。"
      >
        <CheckList items={qualityChecks} />
        <p className={styles.caption}>
          自社アプリでの評価の考え方は<Link className="subtle-link" href="/ai-development/ai-quality-evaluation">AIの品質評価と公開判断</Link>で紹介しています。
        </p>
      </Section>

      <Section
        id="pricing"
        code="06 / PRICING"
        title="開発費用と、含まれる範囲"
        lead="新しいWebサービスは参考費用を公開しています。モバイルアプリや既存アプリへの組み込みは、構成と担当範囲を確認して個別に見積もります。"
        tone="toned"
      >
        <div className={styles.priceLayout}>
          <article className={styles.priceMain}>
            <h3>新しいWebサービスとして公開する場合（{mvp.title}）</h3>
            <p className={styles.priceFigure}>{mvpPlan.range}<small>（税別）</small></p>
            <p className={styles.priceSub}>{mvpPlan.standard}：中心機能1つのWebサービスの例</p>
            <dl className={styles.terms}>
              <div><dt>標準に含むもの</dt><dd>{mvpPlan.includes.join("、")}。</dd></div>
              <div><dt>事前に確認</dt><dd>{mvpPlan.confirm}</dd></div>
              <div><dt>別途見積もり</dt><dd>{mvpPlan.separate}</dd></div>
            </dl>
          </article>
          <div className={styles.priceSide}>
            <article className={styles.miniPrice}>
              <h3>iOS・Androidアプリ、既存アプリへの組み込み、本格展開</h3>
              <p className={styles.miniFigure}>{production.price}</p>
              <p>画面数、OS、認証・課金、既存システムとの接続、運用の分担で費用が変わります。AI・クラウド・ストアなどの継続費用は、開発費とは分けてお示しします。</p>
            </article>
            <article className={styles.miniPrice}>
              <h3>画像・動画の結果に不確実性が大きい場合</h3>
              <p>先に{practicalityAssessment.name}（{practicalityAssessment.price}・税別）や本格PoC（{developmentStage("poc").price}）で、使える条件を確かめることがあります。すべての案件に必要なわけではありません。</p>
            </article>
          </div>
        </div>
        <p className={styles.notice}><strong>標準500万円は、中心機能1つのWebサービスの例です。</strong>両OSのアプリ一式の価格ではありません。{pricingDisclaimer}</p>
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/ai-app-development-cost" data-track="insight_click" data-location="content" data-guide="ai-app-development-cost">AIアプリ開発の費用と見積もりの内訳を読む <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className="text-link" href="/insights/ai-app-running-cost" data-track="insight_click" data-location="content" data-guide="ai-app-running-cost">公開後の運用費と料金設計を読む <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ConsultBand id={id} text="想定する機能と公開先が決まっていれば、概算をお伝えできます。" label="開発範囲と費用を相談する" />
      </Section>

      <Section id="process" code="07 / PROCESS" title="目的を整理し、必要な範囲から開発します" tone="dark">
        <ProcessSteps steps={steps} />
        <div className={styles.roles}>
          <div>
            <h3>貴社にお願いすること</h3>
            <ul>
              <li>事業としての判断と優先順位の決定</li>
              <li>試してもらう利用者や関係部署との調整</li>
              <li>業務上の正しい結果の確認</li>
            </ul>
          </div>
          <div>
            <h3>Cyber Knockが担当すること</h3>
            <ul>
              <li>画面・AI処理・管理機能の設計と実装</li>
              <li>受入条件に沿った動作と結果の確認</li>
              <li>公開手順と運用手順の作成、引き継ぎ</li>
            </ul>
          </div>
        </div>
        <p className={styles.notice}>代表エンジニアが要件整理から実装・公開後の改善まで直接担当します。社内の開発チームと分担する体制にも対応します。</p>
      </Section>

      <Section id="faq" code="08 / FAQ" title="AIアプリ開発のよくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="related" code="09 / RELATED" title="あわせて確認できるページ" tone="toned">
        <RelatedLinks
          links={[
            { href: "/ai-development", label: "AI・新サービス開発の全体像", note: "4つの専門分野と参考費用の一覧" },
            { href: "/ai-development/video-analysis", label: "動画解析AIの開発", note: "録画・スマートフォン動画の解析と組み込み" },
            { href: "/ai-development/image-recognition", label: "画像認識AIの開発", note: "写真から項目を読み取り、確認・記録へ" },
            { href: "/insights/existing-app-ai-integration", label: "既存アプリへAI機能を追加する進め方", track: "insight_click", guide: "existing-app-ai-integration" },
            { href: "/cases/ai-sports-trainer", label: "AIスポーツトレーナーの開発・運用事例", track: "case_study_click" },
            { href: "/demos/ai-sports-trainer", label: "動画解析から画面表示までの実デモ", track: "demo_click" },
          ]}
        />
      </Section>

      <SpecialistContact
        id={id}
        code="10 / CONSULTATION"
        heading="どんな人に、どんな結果を届けたいですか"
        lead="使う人、入力するもの、返したい結果、公開先の4点を文章でお知らせください。仕様書や予算が決まっていなくても相談できます。"
        points={["アイデアや構想の段階から相談できます", "既存アプリへのAI追加も対象です", "初回に機密データや資料を送る必要はありません", "代表エンジニアが内容を確認してご連絡します"]}
      />
    </SpecialistShell>
  )
}

