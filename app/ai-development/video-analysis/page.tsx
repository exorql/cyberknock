import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { DemoVideoPlayer } from "@/components/development/demo-video-player"
import {
  CheckList,
  ConsultBand,
  FaqList,
  ImageVideoPricing,
  ProcessSteps,
  RelatedLinks,
  Section,
  SpecialistContact,
  SpecialistHero,
  SpecialistShell,
  specialistStyles as styles,
} from "@/components/development/specialist-lp"
import { specialistMetadata } from "@/lib/ai-development-pages"

const id = "video-analysis" as const

export const metadata: Metadata = specialistMetadata(id)

const outputs = [
  {
    kicker: "SCENE",
    title: "確認したい場面を探す",
    result: "動作の開始・終了時刻と、その区間の候補映像。",
    use: "長い録画から、担当者が見るべき場面だけを先に並べる。",
    examples: "作業手順の振り返り、研修動画の確認、試合や練習映像の頭出しなど",
  },
  {
    kicker: "MOTION",
    title: "動きを振り返る",
    result: "映像に重ねた姿勢・動作の情報と、確認すべき箇所の説明。",
    use: "撮影した人が、自分の動きのどこを見直すかを理解できる。",
    examples: "フォームの確認、リハビリや運動指導の記録、作業姿勢の振り返りなど",
  },
  {
    kicker: "PRODUCT",
    title: "自社サービスに組み込む",
    result: "動画の受付、処理状況、解析結果、履歴の画面とAPI。",
    use: "利用者がアプリやWebから動画を送り、結果を受け取れる。",
    examples: "会員向けアプリ、スクールや教室の振り返り機能、業務アプリの記録機能など",
  },
] as const

const conditions = [
  { title: "撮影の位置と向き", text: "固定カメラか手持ちか、正面・側面のどちらから撮るか。" },
  { title: "映る人数と重なり", text: "1人か複数人か、体の一部が隠れる場面があるか。" },
  { title: "明るさと手ぶれ", text: "屋内・屋外、照明の変化、スマートフォン撮影のぶれ。" },
  { title: "動画の長さと本数", text: "1本あたりの長さ、月にどのくらいの本数を処理するか。" },
  { title: "結果を待てる時間", text: "数秒で返す必要があるか、数分後の通知でよいか。" },
  { title: "正しい結果を判断する人", text: "業務の担当者や指導者など、出力を確かめられる方。" },
] as const

const evaluation = [
  { title: "うまくいく例と、失敗・保留の例を集める", text: "撮影条件の良い動画だけでなく、現場で実際に起きる失敗例を評価データに含めます。" },
  { title: "見逃しと、誤った候補を分けて数える", text: "必要な場面を拾えなかったのか、不要な場面を出したのかで、改善の方法が変わります。" },
  { title: "時刻のずれと、説明の根拠を確かめる", text: "抽出した区間の前後のずれや、表示する説明が映像と合っているかを人が照合します。" },
  { title: "確認・修正にかかる時間を測る", text: "AIを使うことで、担当者の確認時間がどう変わるかを、業務の判断材料にします。" },
] as const

const scope = [
  { title: "動画の受付", text: "アップロード画面、形式・長さの確認、撮り直しの案内。" },
  { title: "解析の実行と状態の表示", text: "時間のかかる処理を順番に実行し、処理中・完了・失敗を利用者に伝えます。" },
  { title: "結果の保存と表示", text: "解析結果と説明を保存し、利用者や担当者が見返せる画面にします。" },
  { title: "確認・修正と権限", text: "担当者が結果を確定・修正できる画面と、閲覧できる人の範囲を決めます。" },
  { title: "既存システムとの連携", text: "会員情報や業務システムと、APIやファイルで結果を受け渡します。" },
  { title: "通知と利用計測", text: "完了の通知、利用状況と処理件数、失敗の内訳を確認できるようにします。" },
] as const

const steps = [
  ["概要の相談（無料）", "撮影方法、取り出したい情報、使う人を伺い、実現の見通しと進め方をお伝えします。"],
  ["範囲と取り扱いの合意", "評価に使う動画、正しい結果の決め方、保管・削除の手順、費用を合意します。"],
  ["必要な場合だけ検証", "撮影条件によって結果が大きく変わる部分を、合意した動画で先に確かめます。"],
  ["実装と受入確認", "解析処理と画面・連携を実装し、合意した評価データと受入条件で確認します。"],
  ["公開と運用改善", "処理件数、失敗の内訳、費用を見ながら、必要な改修を個別に見積もります。"],
] as const

const faqs = [
  { q: "スマートフォンで撮影した動画でも開発できますか？", a: "ご相談いただけます。画角、明るさ、人物の大きさ、手ぶれ、動きの隠れ方によって解析条件が変わります。対象動画の条件と欲しい結果を確認して、必要な検証と実装の範囲を決めます。" },
  { q: "姿勢や関節の角度を正確に測れますか？", a: "必要な誤差範囲と撮影条件によります。画面上の点を推定できることと、業務判断に使える測定ができることは分けて確認します。見えない箇所や判断できない場面は、保留として返す設計も行います。" },
  { q: "60万円の判定で、アプリまで完成しますか？", a: "60万円は合意した素材と条件で実用性を判断するための検証です。1用途・1種類の入力・1種類の出力で最大2方式、最大30評価単位、かつ動画合計15分または画像50枚まで。画面開発や本番連携は含まず、別途見積もります。" },
  { q: "工場や店舗のカメラを常時監視するシステムも対象ですか？", a: "このページでは録画やアップロード動画を使う解析・サービス組み込みを中心にご案内しています。カメラ設置、現地対応、24時間監視、設備制御が必要な場合は、対応体制も含めて個別に可否を確認します。" },
  { q: "動画を送らずに相談できますか？", a: "はい。撮影方法、対象となる動作、欲しい結果、月間の本数を分かる範囲でお知らせください。実データを使う段階で、利用権限、保管・削除、検証範囲と費用を合意します。" },
] as const

export default function VideoAnalysisPage() {
  return (
    <SpecialistShell id={id}>
      <SpecialistHero
        id={id}
        eyebrow="VIDEO ANALYSIS DEVELOPMENT"
        headline="動画の中の動きを、サービスに使える結果へ。"
        body="スマートフォンで撮影した動画や録画映像から、必要な動きや場面を取り出し、利用者や担当者が確認できる画面にします。対象映像の検証から、Web・モバイルアプリへの組み込みまでご相談ください。"
        primaryLabel="動画解析の用途と開発範囲を相談する"
        secondary={{ label: "25秒の実デモを見る", href: "#demo" }}
        note="自社アプリの画面を公開しています。貴社の映像への適合は、撮影条件と目的を確認して判断します。録画・アップロード動画の解析が主な対象です。"
        visual={
          <figure className={styles.stage} aria-label="動画解析アプリの実画面">
            <div className={styles.stageHead}><span>ACTUAL SCREENS</span><strong>AIスポーツトレーナー（自社開発）</strong></div>
            <div className={styles.shots}>
              <figure className={styles.shot}>
                <img src="/images/cases/01-analysis.jpg" width={333} height={720} loading="lazy" decoding="async" alt="投球映像上に姿勢情報を重ねたAIスポーツトレーナーの解析画面" />
                <figcaption>01 映像に姿勢情報を重ねる</figcaption>
              </figure>
              <figure className={styles.shot}>
                <img
                  src="/images/product/pitching-feedback.webp"
                  srcSet="/images/product/pitching-feedback-320.webp 320w, /images/product/pitching-feedback-480.webp 480w, /images/product/pitching-feedback.webp 640w"
                  sizes="(max-width: 600px) 44vw, (max-width: 900px) 28vw, 220px"
                  width={640}
                  height={1385}
                  loading="lazy"
                  decoding="async"
                  alt="動画の解析結果と改善ポイントを表示したAIスポーツトレーナーの画面"
                />
                <figcaption>02 結果と改善点を伝える</figcaption>
              </figure>
            </div>
            <figcaption className={styles.stageCaption}>
              <strong>自社で公開・運用しているアプリの実画面です</strong>
              表示角度やスコアは分析の表示例であり、認識精度を保証する数値ではありません。
            </figcaption>
          </figure>
        }
      />

      <Section
        id="demo"
        code="01 / DEMO"
        title="映像から分析結果まで、実際の画面で確認できます"
        lead="動画を入力し、姿勢の情報を取り出して、利用者に伝わる説明とアプリの画面にするまでを25秒にまとめました。音声はなく、字幕と下のテキストで内容を確認できます。"
        tone="toned"
      >
        <DemoVideoPlayer />
      </Section>

      <Section
        id="outputs"
        code="02 / OUTPUTS"
        title="必要な出力から、開発する機能を決めます"
        lead="同じ「動画解析」でも、場面を探すのか、動きを評価するのか、サービスとして提供するのかで、必要な処理と画面が変わります。"
      >
        <div className={styles.grid3}>
          {outputs.map((item) => (
            <article className={styles.card} key={item.title}>
              <p className={styles.cardKicker}>{item.kicker}</p>
              <h3>{item.title}</h3>
              <ol className={styles.flow}>
                <li><span>得られる結果</span>{item.result}</li>
                <li><span>できること</span>{item.use}</li>
                <li><span>応用例</span>{item.examples}</li>
              </ol>
            </article>
          ))}
        </div>
        <p className={styles.caption}>応用例は開発に対応できる用途の例であり、顧客への導入実績ではありません。人物の追跡、姿勢の推定、説明文の生成はそれぞれ別の処理です。どれが必要かを最初に合意します。</p>
      </Section>

      <Section
        id="motion"
        code="03 / POSE & MOTION"
        title="姿勢や動作の情報を、結果の説明に使います"
        lead="姿勢推定・骨格推定・動作解析のご相談はこのページで承ります。自社アプリでは、映像上に姿勢の情報を重ね、利用者が動きを振り返れる説明まで実装しています。"
        tone="dark"
      >
        <div className={styles.split}>
          <CheckList
            items={[
              { title: "動作、撮影の向き、人数、隠れ方を確認します", text: "比較したい場面と、体のどの部分が見えている必要があるかを整理します。" },
              { title: "出したい情報と、正しさの判断方法を合意します", text: "角度や時刻をどの程度の誤差で使うか、誰がどう確認するかを決めます。" },
              { title: "判断できない場面は、保留として返します", text: "見えない箇所を推測で埋めず、撮り直しや人の確認へ回す設計にします。" },
            ]}
          />
          <div className={styles.prose}>
            <p>画面上に点や線を表示できることと、業務の判断に使える測定ができることは別です。専門的な計測精度が必要な用途は、撮影条件と評価方法を決めたうえで別途確かめます。</p>
            <p>医療上の診断、指導による上達の効果、あらゆる条件での認識を保証するものではありません。</p>
          </div>
        </div>
      </Section>

      <Section
        id="conditions"
        code="04 / CONDITIONS"
        title="撮り方と、判断したいことを先にそろえます"
        lead="専門的な仕様書は不要です。次の項目を、分かる範囲で文章にしていただければ、必要な検証と開発の範囲を整理できます。"
      >
        <div className={styles.grid3}>
          {conditions.map((item) => (
            <article className={styles.card} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="evaluation"
        code="05 / EVALUATION"
        title="うまくいく映像と、結果を出せない映像を確認します"
        lead="評価の基準とデータを先に合意し、同じ手順で再確認できる記録を残します。デモの1本がうまくいったことで、本番の性能を決めることはしません。"
        tone="toned"
      >
        <CheckList items={evaluation} />
        <p className={styles.caption}>
          自社アプリでの評価の具体例は<Link className="subtle-link" href="/cases/ai-sports-trainer#quality-evaluation" data-track="case_study_click" data-location="content">分析結果を公開するための評価設計</Link>で紹介しています。
        </p>
      </Section>

      <Section
        id="scope"
        code="06 / SCOPE"
        title="解析処理から、使う人の画面まで開発します"
        lead="解析の部分だけ、または受付から結果の画面まで一括でも対応します。見積もりでは、どこまでを当社が担当するかを明確にします。"
      >
        <CheckList items={scope} />
        <p className={styles.notice}><strong>標準の範囲に含まないもの：</strong>カメラなどの機器の選定・設置、現地での常時監視、リアルタイムでの設備制御。必要な場合は、対応体制を含めて個別に可否を確認します。</p>
        <ConsultBand id={id} text="解析処理だけを依頼したい場合も、画面まで一括で依頼したい場合もご相談ください。" label="開発範囲を相談する" />
      </Section>

      <Section
        id="pricing"
        code="07 / PRICING"
        title="本開発の見積もりと、事前検証の費用"
        lead="動画解析の本開発や既存サービスへの組み込みは、条件を確認して個別に見積もります。撮影条件などに不確実性が大きい場合に限り、先に検証をご提案します。"
        tone="toned"
      >
        <ImageVideoPricing
          id={id}
          factors={[
            "動画の長さと本数、同時に処理する件数、必要な応答時間",
            "映る人数と撮影条件、取り出す場面や出力の種類",
            "評価データの準備、正解付けの量、許容できる誤り",
            "画面、確認・修正の機能、既存システムとの連携、運用の分担",
          ]}
          validationLabel="手元の動画で検証する範囲を相談する"
        />
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/ai-video-analysis-poc-cost" data-track="insight_click" data-location="content" data-guide="ai-video-analysis-poc-cost">動画解析の費用と見積もりの見方 <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className="text-link" href="/insights/ai-video-analysis-development-request" data-track="insight_click" data-location="content" data-guide="ai-video-analysis-development-request">動画解析の依頼前に整理する条件 <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section id="process" code="08 / PROCESS" title="映像の目的を確認し、必要な段階から進めます" tone="dark">
        <ProcessSteps steps={steps} />
        <p className={styles.notice}>代表エンジニアが、撮影条件の整理から解析・画面の実装、公開後の改善まで直接担当します。既存の開発チームと分担し、解析部分だけを担当することもできます。</p>
      </Section>

      <Section id="faq" code="09 / FAQ" title="動画解析AIの開発でよくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="related" code="10 / RELATED" title="あわせて確認できるページ" tone="toned">
        <RelatedLinks
          links={[
            { href: "/ai-development", label: "AI・新サービス開発の全体像", note: "4つの専門分野と参考費用の一覧" },
            { href: "/insights/ai-video-analysis-development-request", label: "動画解析の依頼前に整理する条件", track: "insight_click", guide: "ai-video-analysis-development-request" },
            { href: "/insights/ai-video-analysis-poc-cost", label: "動画解析の費用と見積もりの見方", track: "insight_click", guide: "ai-video-analysis-poc-cost" },
            { href: "/cases/ai-sports-trainer#quality-evaluation", label: "分析結果を公開するための評価設計", track: "case_study_click" },
            { href: "/ai-development/ai-app-development", label: "AIアプリ全体の開発", note: "会員・課金・管理画面まで含めて開発" },
            { href: "/ai-development/image-recognition", label: "画像認識AIの開発", note: "写真から項目を読み取り、確認・記録へ" },
          ]}
        />
      </Section>

      <SpecialistContact
        id={id}
        code="11 / CONSULTATION"
        heading="どんな映像から、何を取り出したいですか"
        lead="撮影方法、対象となる動作や場面、必要な出力、現在のシステムを文章でお知らせください。業種を問わずご相談いただけます。"
        points={["初回に動画を添付する必要はありません", "解析部分だけの依頼にも対応します", "検証が必要かどうかも含めてご提案します", "代表エンジニアが内容を確認してご連絡します"]}
      />
    </SpecialistShell>
  )
}
