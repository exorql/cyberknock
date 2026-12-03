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
import { specialistMetadata } from "@/lib/ai-development-pages"
import { mvpPlan, practicalityAssessment } from "@/lib/ai-development-pricing"
import { site } from "@/lib/site"

const id = "ai-app-development" as const

export const metadata: Metadata = specialistMetadata(id)

const fits = [
  { title: "有料会員や利用者がいるアプリ・SaaS", text: "既存の会員と課金を変えずに、写真や動画を使う機能を追加して、継続利用や上位プランの価値を高めたい。" },
  { title: "スポーツ・フィットネス・ウェルネスのサービス", text: "利用者が撮った動画や写真に、個別のフィードバックや記録を返す機能を検討している。" },
  { title: "業界特化のSaaS・業務システム", text: "現場の写真や記録を扱う機能に、分類・確認・下書き作成などのAI処理を加えたい。" },
  { title: "画像・動画AIの専門部分を任せたい開発会社", text: "画面や全体の進行は自社で担い、AI処理・評価・原価の設計を分担したい。" },
] as const

const integrationPoints = [
  {
    kicker: "ACCOUNT",
    title: "会員・認証",
    rows: [
      ["既存", "ログイン、会員情報、権限"],
      ["追加", "AI処理を呼べる人と、結果を見られる人の範囲を既存の権限に合わせる"],
    ],
  },
  {
    kicker: "BILLING",
    title: "課金・プラン",
    rows: [
      ["既存", "サブスクリプション、ストア課金、Web決済"],
      ["追加", "プラン別の利用回数、失敗時の扱い、上限に達したときの案内"],
    ],
  },
  {
    kicker: "UI",
    title: "画面・デザイン",
    rows: [
      ["既存", "既存の画面、ブランド、操作の流れ"],
      ["追加", "撮影・アップロード、処理中、結果、撮り直しの画面を既存の流れに合わせる"],
    ],
  },
  {
    kicker: "API",
    title: "API・バックエンド",
    rows: [
      ["既存", "既存のAPI、サーバー、外部連携"],
      ["追加", "受付と結果通知を分けたAI処理、再試行の上限、処理状態の取得"],
    ],
  },
  {
    kicker: "DATA",
    title: "データベース・保存",
    rows: [
      ["既存", "利用者データ、画像・動画の保存先"],
      ["追加", "結果と履歴の保存形式、保存期間、AIへ送るデータの最小化"],
    ],
  },
  {
    kicker: "OPS",
    title: "計測・運用",
    rows: [
      ["既存", "アクセス解析、問い合わせ対応、リリース手順"],
      ["追加", "処理件数・失敗・費用の記録、機能だけを止める設定、段階的な公開"],
    ],
  },
] as const

const useCases = [
  {
    kicker: "VIDEO",
    title: "会員が撮った動画に、個別のフィードバックを返す",
    rows: [
      ["入力", "既存アプリから動画をアップロードする"],
      ["AI", "姿勢や動作を解析し、観察できた点と改善点をまとめる"],
      ["確認", "評価できない動画は、理由と撮り直し方を返す"],
      ["結果", "結果と練習の提案を表示し、履歴として残す"],
    ],
  },
  {
    kicker: "PHOTO",
    title: "写真から内容を読み取り、記録やレポートにする",
    rows: [
      ["入力", "利用者や担当者がスマートフォンで写真を撮る"],
      ["AI", "写っている内容を分類し、項目ごとに整理する"],
      ["確認", "不確かな項目だけを担当者が確認・修正する"],
      ["結果", "記録として保存し、既存の一覧や帳票で使う"],
    ],
  },
  {
    kicker: "COACH",
    title: "結果をもとに、相談や次の提案につなげる",
    rows: [
      ["入力", "利用者がアプリ内で質問や状況を入力する"],
      ["AI", "保存済みの結果や履歴を参照して回答案をつくる"],
      ["確認", "根拠が足りない場合は人の対応へ回す"],
      ["結果", "回答や提案を返し、やり取りを記録する"],
    ],
  },
] as const

const builtInProducts = [
  { title: "動画の受付から結果表示まで", text: "撮影動画の受付、姿勢推定とマルチモーダルAIによる解析、出力の検査、保存、結果と練習提案の表示までを、一つの機能としてつないでいます。" },
  { title: "会員認証・サブスクリプション・利用枠", text: "ログイン中の会員と購入情報の照合、購入の復元、無料枠と有料プランの利用回数の管理を、AI処理と合わせて設計しています。" },
  { title: "品質評価と回帰の確認", text: "AIの応答成功、画面に届いた結果、内容の妥当性を分けて評価し、モデルや指示の変更時に評価データで比較する仕組みを整えています。" },
  { title: "処理時間と推論原価の記録", text: "AI呼び出しごとの使用量と処理時間を記録し、処理の段階ごとに時間の上限を設けています。失敗や再試行を含めた、使える結果1件当たりの原価で考えます。" },
] as const

const comparison = [
  {
    code: "A",
    title: "AIのAPIや既製SDKを組み込む",
    fit: ["汎用的な読み取りや骨格の検出で目的を満たせる", "結果をそのまま表示してよい", "利用量が少なく、原価の管理が重要でない"],
    note: "既製品で足りる場合は、個別開発をおすすめしません。導入方法の確認からご相談いただけます。",
  },
  {
    code: "B",
    title: "AIの部分だけを試作する",
    fit: ["自社のデータで使えるかを先に確かめたい", "評価の基準や必要なデータが決まっていない", "本番化は結果を見てから判断したい"],
    note: "試作が動くことと、会員や課金とつながった機能として運用できることは別に確認します。",
  },
  {
    code: "C",
    title: "既存サービスの機能として組み込む",
    fit: ["有料会員や既存の利用者に提供する", "失敗時の表示、利用回数、原価まで決める必要がある", "公開後も品質と費用を見ながら改善したい"],
    note: "Cyber Knockが主に担当する範囲です。AI処理から画面・課金・運用の接続まで、合意した範囲で実装します。",
  },
] as const

const deliverables = [
  { title: "入力画面と、受け付けるデータの条件", text: "写真・動画・文章のどれを、どの形式と大きさで受け付けるかを決め、条件外の入力を画面で案内します。" },
  { title: "処理中の表示、再試行、結果が出ないときの案内", text: "待ち時間の表示、失敗時の再試行の上限、解析できない理由の伝え方まで設計します。" },
  { title: "結果の表示、確認・修正、履歴の保存", text: "AIの出力をそのまま出さず、検査してから利用者が理解できる形に整えます。修正できる項目と、見返せる範囲を決めます。" },
  { title: "既存の認証・課金・管理画面との接続", text: "誰が使え、どのプランで何回使えるか、運営者が何を確認できるかを、既存の仕組みに合わせて実装します。" },
  { title: "公開手順、利用計測、問い合わせ対応の分担", text: "段階的な公開、処理件数と費用の計測、公開後の問い合わせと保守をどちらが担うかを合意して引き渡します。" },
] as const

const qualityChecks = [
  { title: "入力のばらつき", text: "暗い写真、ぶれた動画、想定外の内容が来たときに、どの結果を返すかを確認します。" },
  { title: "誤った結果の扱い", text: "どの誤りが許容できないかを先に決め、確信が持てない結果は保留や人の確認へ回します。" },
  { title: "成功の数え方", text: "AIが応答した件数ではなく、検査を通って画面に届き、内容を確かめた結果の件数で評価します。" },
  { title: "待ち時間", text: "利用者が待てる時間を決め、処理を分ける、先に受付だけ返すなどの構成を選びます。" },
  { title: "使える結果1件当たりの費用", text: "AIの利用料に、失敗時の再処理や保存、人の確認の費用を含めて見込み、プランと利用回数の上限を検討します。" },
] as const

const steps = [
  ["概要の相談（無料）", "対象のサービス、追加したい機能、利用者、現在の構成を伺い、組み込みの見通しをお伝えします。"],
  ["範囲と分担の合意", "中心となる機能、既存の画面・認証・課金との境目、別途になる項目を整理し、費用と進め方を合意します。"],
  ["必要な場合だけ検証", "データによって結果が大きく変わる部分に限り、有償で使える条件を先に確かめます。"],
  ["実装と受入確認", "AI処理と既存システムとの接続を実装し、合意した評価データと受入条件で確認します。"],
  ["段階公開と改善", "一部の利用者から公開し、処理件数・失敗・費用を見ながら、必要な改修を個別に見積もります。"],
] as const

const faqs = [
  { q: "既存のアプリにAI機能だけを追加できますか？", a: "はい。主な対象です。既存の画面や認証をどちらが担当するか、AIへ送れるデータ、結果の保存先、失敗時の表示を確認して見積もります。現行コードの詳しい調査が必要な場合は、先に調査範囲と費用を合意します。" },
  { q: "既存の開発会社や社内チームと分担できますか？", a: "できます。例えば、画面と全体の進行を既存の開発担当が持ち、当社がAI処理、出力の検査、評価、原価の記録を担当する分担です。境目となるAPIや画面の仕様を先に決めて進めます。" },
  { q: "課金や利用回数の制限も含めて依頼できますか？", a: "ご相談いただけます。既存のプランに利用回数を加える、失敗した処理を回数に数えない、上限に達したときに案内するなど、AIの原価と利用者の体験の両方から設計します。" },
  { q: "AIの精度が心配です。必ずPoCが必要ですか？", a: "必須ではありません。既存技術で方式と条件が見通せる場合は実装から進めます。データによって結果が大きく変わる部分は、有償検証で使える条件を先に確認します。どちらの場合も、公開前の受入条件を合意します。" },
  { q: "新しいAIアプリの開発も依頼できますか？", a: "対応しています。最初に届ける価値を一つに絞り、Webから始めるか、iOS・Androidも作るかを用途と予算で決めます。新規サービスの検証が目的の場合は、MVP開発のページもご覧ください。" },
  { q: "公開APIやSDKとして提供していますか？", a: "現在、外部向けのAPIやSDKは販売していません。貴社のアプリや業務システムに合わせて、個別に組み込む形でご提供しています。" },
] as const

export default function AiAppDevelopmentPage() {
  return (
    <SpecialistShell id={id}>
      <SpecialistHero
        id={id}
        eyebrow="AI FEATURES FOR EXISTING APPS"
        headline="今のサービスに、使えるAI機能を。"
        body="既存の会員・課金・画面を活かして、画像・動画AI機能を追加。新規のWeb・iOS・Androidアプリ開発にも対応します。"
        primaryLabel="AI機能の開発範囲を相談する"
        primaryService="ai-improvement"
        secondary={{ label: "既存サービスへの組み込み方を見る", href: "#integration" }}
        proofLine={<><strong>自社AIアプリの開発・継続運用</strong><span>／</span><Link href="/cases/ai-sports-trainer" data-track="case_study_click" data-location="hero">品質・課金・原価の設計事例</Link></>}
        note="初回の適合確認・概算は無料。データ検証・詳細設計は範囲と費用を合意して実施します。"
        visual={
          <figure className={styles.stage} aria-label="自社AIアプリの画面">
            <div className={styles.stageHead}><span>FIRST-PARTY PRODUCTS</span><strong>自社企画・開発・運用</strong></div>
            <div className={styles.shots} style={{ ["--shots" as string]: 3 }}>
              <figure className={styles.shot}>
                <img src="/images/cases/01-analysis.jpg" width={333} height={720} loading="eager" decoding="async" alt="投球映像上に姿勢情報を重ねたAIスポーツトレーナーの解析画面" />
                <figcaption>動画の解析</figcaption>
              </figure>
              <figure className={styles.shot}>
                <img
                  src="/images/product/pitching-feedback.webp"
                  srcSet="/images/product/pitching-feedback-320.webp 320w, /images/product/pitching-feedback-480.webp 480w, /images/product/pitching-feedback.webp 640w"
                  sizes="(max-width: 600px) 30vw, (max-width: 900px) 20vw, 170px"
                  width={640}
                  height={1385}
                  loading="eager"
                  decoding="async"
                  alt="動画の解析結果と改善ポイントを表示したAIスポーツトレーナーの画面"
                />
                <figcaption>結果と改善点</figcaption>
              </figure>
              <figure className={styles.shot}>
                <img src="/images/product/choleste-store-meal-analysis.webp" srcSet="/images/product/choleste-store-meal-analysis-400.webp 400w, /images/product/choleste-store-meal-analysis.webp 804w" sizes="(max-width: 600px) 26vw, (max-width: 850px) 26vw, 160px" width={804} height={1748} loading="eager" decoding="async" alt="食事写真の分析例を紹介するコレステAIのApp Store掲載画像" />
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
        id="fit"
        code="01 / FOR WHOM"
        title="既存サービスへのAI追加を検討する企業へ"
        lead="新しいアプリを一から作るより、今の利用者と仕組みを活かしてAI機能を加えるご相談を主に承っています。次のような状況に向いています。"
      >
        <CheckList items={fits} />
        <p className={styles.caption}>新しいAIアプリやWebサービスの開発にも対応します。AIを使わない新規サービスは<Link className="subtle-link" href="/ai-development/mvp-development">MVP・新規サービス開発</Link>をご覧ください。</p>
      </Section>

      <Section
        id="integration"
        code="02 / INTEGRATION"
        title="今ある会員・課金・画面・APIを活かして組み込みます"
        lead="既存の仕組みを作り直さず、AI処理と結果の受け渡しを追加します。見積もりの前に、既存システムとの境目で何を決めるかを一緒に整理します。"
        tone="toned"
      >
        <FlowCases cases={integrationPoints} />
        <p className={styles.notice}>
          <strong>現行のコードを詳しく調べる必要がある場合</strong>は、調査の範囲と費用を先に合意します。初回の相談でソースコードや機密データをお送りいただく必要はありません。
        </p>
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/existing-app-ai-integration" data-track="insight_click" data-location="content" data-guide="existing-app-ai-integration">既存アプリへAI機能を追加する進め方を読む <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className="text-link" href="/insights/ai-app-subscription-design" data-track="insight_click" data-location="content" data-guide="ai-app-subscription-design">サブスクリプション・利用枠・推論原価の設計を読む <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ConsultBand id={id} text="追加したい機能と、今のサービスの構成が分かれば、組み込みの範囲を整理できます。" label="既存サービスへのAI機能追加を相談する" service="ai-improvement" />
      </Section>

      <Section
        id="use-cases"
        code="03 / USE CASES"
        title="追加する機能の例"
        lead="技術の名前から決める必要はありません。利用者が何を入力し、どんな結果を受け取るかが分かれば、必要な処理と開発範囲を整理できます。"
      >
        <FlowCases cases={useCases} />
        <p className={styles.caption}>上記は開発に対応できる構成の例です。顧客への導入実績として掲載しているものではありません。</p>
      </Section>

      <Section
        id="proof"
        code="04 / OUR PRODUCTS"
        title="自社アプリで、AI機能を運用まで実装しています"
        lead="受託案件の非公開情報ではなく、自社で企画・開発し、公開後も運用している2つのアプリです。AIの結果を、会員・課金・履歴とつないで利用者に届けています。"
        tone="toned"
      >
        <CheckList items={builtInProducts} />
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
            <div className={styles.proofTop}><span>PRODUCT 02 / 写真 → 整理 → 記録・振り返り</span><small>iOS・Android・Web 公開中</small></div>
            <h3>コレステAI</h3>
            <div className={styles.prose}>
              <p>食事の写真や健康診断の数値を扱い、食事と生活習慣の振り返りを支援するアプリです。画像と数値の入力を整理して保存し、利用者が見返せる形にしています。</p>
              <p>出力の形式の検査、医療行為に踏み込まない表現の制御、サブスクリプション課金、公開後の改善までを自社で運用しています。診断や治療の効果を示すものではありません。</p>
            </div>
            <div className={styles.linkStack}>
              <a className="text-link" href={site.cholesteUrl} target="_blank" rel="noopener">コレステAI公式サイト <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
              <div className={styles.storeRow}>
                <a href={site.cholesteAppStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="app_store">App Store <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
                <a href={site.cholesteGooglePlay} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="google_play">Google Play <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
              </div>
            </div>
          </div>
          <ul className={styles.proofMedia} style={{ ["--cols" as string]: 2 }}>
            <li><figure><img src="/images/product/choleste-store-lipid-report.webp" srcSet="/images/product/choleste-store-lipid-report-400.webp 400w, /images/product/choleste-store-lipid-report.webp 804w" sizes="(max-width: 600px) 45vw, 200px" width={804} height={1748} loading="lazy" decoding="async" alt="コレステAIの脂質レポートを紹介するApp Store掲載画像" /><figcaption>App Store掲載画像・分析例</figcaption></figure></li>
            <li><figure><img src="/images/product/choleste-store-lab-history.webp" srcSet="/images/product/choleste-store-lab-history-400.webp 400w, /images/product/choleste-store-lab-history.webp 804w" sizes="(max-width: 600px) 45vw, 200px" width={804} height={1748} loading="lazy" decoding="async" alt="コレステAIの検査履歴を紹介するApp Store掲載画像" /><figcaption>App Store掲載画像・履歴例</figcaption></figure></li>
          </ul>
        </article>
        <ConsultBand id={id} text="同じように、AIの結果を会員や利用者へ届ける機能を検討していますか。" label="既存サービスへのAI機能追加を相談する" service="ai-improvement" />
      </Section>

      <Section
        id="approach"
        code="05 / CHOOSING AN APPROACH"
        title="AIの呼び出しだけで足りるか、機能として作るか"
        lead="AIのAPIや既製のSDKで十分な場合もあります。目的と運用の条件から、どの方法が合うかを先に判断します。"
      >
        <div className={styles.compare}>
          {comparison.map((item) => (
            <div key={item.code}>
              <h3><span>{item.code}</span>{item.title}</h3>
              <ul>{item.fit.map((line) => <li key={line}>{line}</li>)}</ul>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="deliverables"
        code="06 / DELIVERABLES"
        title="AIの結果を、利用者が使える状態まで整えます"
        lead="AIの機能が動くことと、会員が迷わず使い続けられることは別の課題です。入力から結果の確認、課金や運用との接続まで、必要な範囲を開発します。"
        tone="toned"
      >
        <CheckList items={deliverables} />
      </Section>

      <Section
        id="quality"
        code="07 / QUALITY & COST"
        title="公開する前に、品質と費用の条件を確かめます"
        lead="品質の確認は、別売りの評価サービスではなく開発の工程に含めます。合意したデータと受入条件で、結果を出せないときの画面と1件当たりの費用まで確認します。"
      >
        <CheckList items={qualityChecks} />
        <p className={styles.caption}>
          自社アプリでの評価の考え方は<Link className="subtle-link" href="/ai-development/ai-quality-evaluation">AIの品質評価と公開判断</Link>で紹介しています。
        </p>
      </Section>

      <Section
        id="pricing"
        code="08 / PRICING"
        title="開発費用について"
        lead="既存サービスへのAI機能の組み込み、新規アプリの開発ともに、必要な機能や担当範囲に応じて個別にお見積もりします。初回相談・概算見積もりは無料です。"
        tone="toned"
      >
        <div className={styles.priceLayout}>
          <article className={styles.priceMain}>
            <h3>既存サービスへのAI機能の組み込み</h3>
            <p className={styles.priceSub}>1つのサービスに1つの機能を加える範囲から、個別にお見積もりします。</p>
            <dl className={styles.terms}>
              <div><dt>主な範囲</dt><dd>入力の受付、AI処理と出力の検査、結果・履歴の保存と表示、既存の権限・課金との接続、評価と公開手順。</dd></div>
              <div><dt>費用が変わる条件</dt><dd>入力の種類と量、既存システムとの接続の数、評価データの準備、同時に処理する件数、運用の分担。</dd></div>
              <div><dt>別途見積もり</dt><dd>現行コードの詳しい調査、独自モデルの学習、大量の正解付け、合意範囲外の画面や機能。</dd></div>
            </dl>
          </article>
          <div className={styles.priceSide}>
            <article className={styles.miniPrice}>
              <h3>新しいAIアプリ・Webサービスの開発</h3>
              <p>WebサービスのMVPから、iOS・Androidアプリの本格開発まで対応します。{mvpPlan.confirm}</p>
            </article>
            <article className={styles.miniPrice}>
              <h3>画像・動画の結果に不確実性が大きい場合</h3>
              <p>先に{practicalityAssessment.name}や本格PoCで、使える条件を確かめることがあります。すべての案件に必要なわけではありません。</p>
            </article>
            <article className={styles.miniPrice}>
              <h3>公開後の継続費用</h3>
              <p>AI・クラウド・ストアなどの利用料は、開発費と分けて試算します。公開後の改修や改善は、対象と範囲を決めて個別に見積もります。</p>
            </article>
          </div>
        </div>
        <p className={styles.notice}>開発範囲、成果物、納期、費用を合意してから着手します。実データを使う検証や既存コードの詳細調査が必要な場合は、内容と費用を事前にご案内します。</p>
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/ai-app-development-cost" data-track="insight_click" data-location="content" data-guide="ai-app-development-cost">AIアプリ開発の費用と見積もりの内訳を読む <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className="text-link" href="/insights/ai-app-running-cost" data-track="insight_click" data-location="content" data-guide="ai-app-running-cost">公開後の運用費と1件当たりの原価を読む <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section id="process" code="09 / PROCESS" title="既存の仕組みとの境目を決めてから開発します" tone="dark">
        <ProcessSteps steps={steps} />
        <div className={styles.roles}>
          <div>
            <h3>貴社にお願いすること</h3>
            <ul>
              <li>事業としての判断と優先順位の決定</li>
              <li>既存の環境・API・テスト用アカウントの用意</li>
              <li>業務上の正しい結果の確認と、利用者への案内</li>
            </ul>
          </div>
          <div>
            <h3>Cyber Knockが担当すること</h3>
            <ul>
              <li>AI処理・出力の検査・結果の保存と表示の設計と実装</li>
              <li>受入条件に沿った品質・待ち時間・費用の確認</li>
              <li>公開手順と運用手順の作成、引き継ぎ</li>
            </ul>
          </div>
        </div>
        <p className={styles.notice}>代表エンジニアが要件整理から実装・公開後の改善まで直接担当します。業界SaaSや開発会社が販売・全体の進行・一次対応を担い、当社が画像・動画AI機能の実装と評価を担当する分担にも対応します。</p>
      </Section>

      <Section id="faq" code="10 / FAQ" title="AIアプリ開発・AI機能の組み込みのよくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="related" code="11 / RELATED" title="あわせて確認できるページ" tone="toned">
        <RelatedLinks
          links={[
            { href: "/cases/ai-sports-trainer", label: "AIスポーツトレーナーの開発・運用事例", note: "動画の受付から課金・評価・原価まで", track: "case_study_click" },
            { href: "/ai-development/video-analysis", label: "動画解析AIの開発", note: "姿勢推定・動作解析・AIフィードバック" },
            { href: "/ai-development/image-recognition", label: "画像認識AIの開発", note: "写真から項目を読み取り、確認・記録へ" },
            { href: "/insights/existing-app-ai-integration", label: "既存アプリへAI機能を追加する進め方", track: "insight_click", guide: "existing-app-ai-integration" },
            { href: "/insights/ai-app-subscription-design", label: "AIアプリのサブスクリプションと利用枠の設計", track: "insight_click", guide: "ai-app-subscription-design" },
            { href: "/ai-development", label: "AI・新サービス開発の全体像", note: "4つの専門分野と開発の進め方" },
          ]}
        />
      </Section>

      <SpecialistContact
        id={id}
        code="12 / CONSULTATION"
        heading="どのサービスに、どんなAI機能を加えたいですか"
        lead="対象のサービスと利用者、追加したい機能、現在の構成（Web・iOS・Android、認証・課金の仕組み）を分かる範囲でお知らせください。新しいアプリの構想段階でも相談できます。"
        points={["既存サービスへのAI追加が主な対象です", "開発会社・社内チームとの分担にも対応します", "初回にソースコードや機密データを送る必要はありません", "代表エンジニアが内容を確認してご連絡します"]}
      />
    </SpecialistShell>
  )
}
