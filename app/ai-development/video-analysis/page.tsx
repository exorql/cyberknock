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

const apiVsService = {
  api: [
    "画像や動画のフレームごとの、身体の主要な点の位置",
    "それぞれの点が写っている・存在する可能性",
    "画面上の座標と、腰の中心を基準にした推定の3次元座標",
  ],
  service: [
    "対象の動作を、開始・終了などの局面に分ける",
    "見えない部位や判定できない場面を、点数にせず保留として扱う",
    "観察できた事実と、そこからの解釈、次の練習や作業の提案を分ける",
    "利用者に分かる言葉と映像の根拠で、結果を画面に表示する",
    "履歴として保存し、前回との比較や指導者の確認に使う",
    "処理時間・失敗・1件当たりの費用を記録し、プランや上限に反映する",
  ],
} as const

const outputs = [
  {
    kicker: "MOTION",
    title: "動作を解析し、振り返る",
    result: "映像に重ねた姿勢の情報、動作の局面、確認すべき箇所の説明。",
    use: "撮影した人や指導者が、動きのどこを見直すかを理解できる。",
    examples: "フォームの確認、運動指導の記録、作業姿勢の振り返りなど",
  },
  {
    kicker: "COACHING",
    title: "個別のフィードバックを届ける",
    result: "観察できた点、改善の優先順位、次に試す練習や作業の提案。",
    use: "利用者ごとの動画に合わせた助言を、アプリや業務画面で受け取れる。",
    examples: "会員向けのフォーム解説、スクールの練習課題、研修動画へのコメント案など",
  },
  {
    kicker: "HISTORY",
    title: "結果を可視化し、履歴で比べる",
    result: "解析結果と説明の保存、前回との比較、課題の進み具合。",
    use: "継続して撮影するほど、変化と次の課題が分かりやすくなる。",
    examples: "練習記録、個人カルテ、指導者向けの一覧や確認画面など",
  },
] as const

const coaching = [
  { title: "専門家の基準を、観察できる項目に分ける", text: "競技や業務の専門家が見ているポイントを、映像から確認できる項目と、確認できない項目に分けて定義します。" },
  { title: "事実・解釈・提案を分けて出力する", text: "「何が映っていたか」と「それが何を意味するか」「次に何をするか」を分け、映像で確認できないことを断定しない出力にします。" },
  { title: "評価できなかった項目は、点数を表示しない", text: "画角や隠れによって判断できない項目は、推測で採点せず、撮り直しや人の確認を案内します。" },
  { title: "指導者が確認・修正できる流れを用意する", text: "必要な用途では、AIの提案を指導者が確認してから利用者に届ける画面と、修正の記録を設計します。" },
  { title: "対象者に合わせた言葉と安全への配慮", text: "子ども・初心者・リハビリ中の方など、利用者に合わせた表現にし、医療上の判断や上達の保証に見える言い回しを避けます。" },
] as const

const conditions = [
  { title: "撮影の位置と向き（視点の違い）", text: "正面・側面・斜めのどれから撮るか。向きが変わると、同じ動作でも見える関節と角度が変わります。" },
  { title: "見えない部位", text: "体の一部が画面外に出る、道具や他の人に隠れる場面があるか。見えない部位は評価から外す設計にします。" },
  { title: "映る人数と重なり", text: "1人か複数人か。複数人が映る場合は、誰を解析するかの指定や本人の識別が別に必要になります。" },
  { title: "2Dと3Dの違い", text: "1台のカメラから得られるのは主に画面上の位置です。奥行きや実寸の精密な測定が必要な場合は、撮影方法と評価を別に設計します。" },
  { title: "動画の長さと画質", text: "1本の長さ、解像度、暗さや手ぶれ。長い動画は解析する区間の絞り込みが、低画質の動画は撮り直しの案内が必要です。" },
  { title: "結果を待てる時間と本数", text: "数秒で返すか、数分後の通知でよいか。月にどのくらいの本数を処理するかで、構成と原価が変わります。" },
] as const

const evaluation = [
  { title: "AIの応答成功と、使える結果を分けて数える", text: "モデルが応答した、出力の形式を満たした、保存できた、画面に表示できた、内容が映像と合っていた、利用者に役立った。これらを別々に記録します。" },
  { title: "うまくいく例と、失敗・保留の例を集める", text: "撮影条件の良い動画だけでなく、現場で実際に起きる失敗例と、判定を保留すべき例を評価データに含めます。" },
  { title: "開発用と最終確認用の動画を分ける", text: "調整に使った動画だけで合格を判断しないよう、同じ撮影から切り出した動画が両方に入っていないかも確かめます。" },
  { title: "変更のたびに、同じ条件で比べる", text: "モデル、指示文、評価の基準を変えるときは、版を記録し、同じ評価データで前の版と比べてから公開を判断します。" },
] as const

const cost = [
  { title: "処理時間の上限と中断", text: "受付、解析、保存の段階ごとに時間の上限を決め、超えた処理は中断して失敗として扱います。利用者には状態と次の操作を伝えます。" },
  { title: "解析に送る量の調整", text: "動画の長さや解像度、解析する区間を用途に合わせて絞り、必要以上の量をAIへ送らない設計を検討します。" },
  { title: "使える結果1件当たりの原価", text: "失敗や再試行を含めたAIの利用料の合計を、画面に届いて内容を確かめた件数で割って、プランと利用回数の上限を決めます。" },
] as const

const scope = [
  { title: "動画の受付", text: "既存アプリからのアップロード、形式・長さの確認、撮り直しの案内。保存先と所有者の確認。" },
  { title: "解析の実行と状態の表示", text: "時間のかかる処理を順番に実行し、処理中・完了・失敗・保留を利用者に伝えます。" },
  { title: "結果の保存と表示", text: "解析結果と説明を既存のデータに合わせて保存し、利用者や担当者が見返せる画面にします。" },
  { title: "会員・権限・利用回数", text: "既存の会員情報と権限に合わせ、プランごとの利用回数や、失敗時の扱いを決めます。" },
  { title: "既存システムとの連携", text: "既存のAPIや業務システムと、結果や処理状態を受け渡します。" },
  { title: "通知と利用計測", text: "完了の通知、処理件数、失敗の内訳、処理時間と費用を確認できるようにします。" },
] as const

const steps = [
  ["概要の相談（無料）", "撮影方法、取り出したい情報、使う人、既存のサービスを伺い、実現の見通しと進め方をお伝えします。"],
  ["範囲と取り扱いの合意", "評価に使う動画、正しい結果の決め方、保管・削除の手順、既存システムとの分担と費用を合意します。"],
  ["必要な場合だけ検証", "撮影条件によって結果が大きく変わる部分を、合意した動画で先に確かめます。"],
  ["実装と受入確認", "解析処理と画面・連携を実装し、合意した評価データと受入条件で確認します。"],
  ["公開と運用改善", "処理件数、失敗の内訳、費用を見ながら、必要な改修を個別に見積もります。"],
] as const

const faqs = [
  { q: "MediaPipeなどの姿勢推定ライブラリや既製SDKで足りませんか？", a: "骨格の点を取り出す、回数を数えるといった用途なら、既存のライブラリやSDKで十分な場合があります。その場合は個別開発をおすすめしません。対象の動作に合わせた評価、判定保留、個別のフィードバック、履歴、課金との接続が必要な場合に、機能として開発します。" },
  { q: "スマートフォンで撮影した動画でも開発できますか？", a: "ご相談いただけます。画角、明るさ、人物の大きさ、手ぶれ、動きの隠れ方によって解析条件が変わります。対象動画の条件と欲しい結果を確認して、必要な検証と実装の範囲を決めます。" },
  { q: "姿勢や関節の角度を正確に測れますか？", a: "必要な誤差範囲と撮影条件によります。画面上の点を推定できることと、業務判断に使える測定ができることは分けて確認します。見えない箇所や判断できない場面は、保留として返す設計も行います。" },
  { q: "動画解析のAPIやSDKを提供していますか？", a: "現在、外部向けの公開APIやSDKは販売していません。貴社のアプリや業務システムに合わせて、解析処理と結果の受け渡しを個別に組み込みます。" },
  { q: "事前検証だけで、アプリまで完成しますか？", a: "事前検証は合意した素材と条件で実用性を判断するための工程です。1用途・1種類の入力・1種類の出力で最大2方式、最大30評価単位、かつ動画合計15分または画像50枚まで。画面開発や本番連携は含まず、別途見積もります。" },
  { q: "工場や店舗のカメラを常時監視するシステムも対象ですか？", a: "このページでは録画やアップロード動画を使う解析・サービス組み込みを中心にご案内しています。カメラ設置、現地対応、24時間監視、設備制御が必要な場合は、対応体制も含めて個別に可否を確認します。" },
] as const

export default function VideoAnalysisPage() {
  return (
    <SpecialistShell id={id}>
      <SpecialistHero
        id={id}
        eyebrow="VIDEO ANALYSIS DEVELOPMENT"
        headline="動画から、次の練習や作業につながる分析へ。"
        body="姿勢推定・動作解析からAIフィードバック、履歴表示まで。既存のアプリや業務システムへの組み込みを支援します。"
        primaryLabel="動画解析の開発範囲を相談する"
        secondary={{ label: "25秒の実デモを見る", href: "#demo" }}
        proofLine={<><strong>自社動画AIアプリを開発・継続運用</strong><span>／</span><Link href="/cases/ai-sports-trainer" data-track="case_study_click" data-location="hero">分析不能・品質評価・運用の設計事例</Link></>}
        note="初回の適合確認・概算は無料。データ検証・詳細設計は範囲と費用を合意して実施します。"
        visual={
          <figure className={styles.stage} aria-label="動画解析アプリの実画面">
            <div className={styles.stageHead}><span>ACTUAL SCREENS</span><strong>AIスポーツトレーナー（自社開発）</strong></div>
            <div className={styles.shots}>
              <figure className={styles.shot}>
                <img src="/images/cases/01-analysis.jpg" width={333} height={720} loading="eager" fetchPriority="high" decoding="async" alt="投球映像上に姿勢情報を重ねたAIスポーツトレーナーの解析画面" />
                <figcaption>01 映像に姿勢情報を重ねる</figcaption>
              </figure>
              <figure className={styles.shot}>
                <img
                  src="/images/product/pitching-feedback.webp"
                  srcSet="/images/product/pitching-feedback-320.webp 320w, /images/product/pitching-feedback-480.webp 480w, /images/product/pitching-feedback.webp 640w"
                  sizes="(max-width: 600px) 44vw, (max-width: 900px) 28vw, 220px"
                  width={640}
                  height={1385}
                  loading="eager"
                  fetchPriority="low"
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
        id="api-vs-service"
        code="02 / BEYOND KEYPOINTS"
        title="骨格の座標を取ることと、サービスで使える分析は違います"
        lead="姿勢推定のライブラリやAPIは、身体の点の位置を返します。利用者が納得して次の行動に移れる分析にするには、その先の設計が必要です。"
      >
        <div className={styles.grid2}>
          <article className={styles.card}>
            <p className={styles.cardKicker}>POSE API / SDK</p>
            <h3>姿勢推定のAPI・SDKが返すもの</h3>
            <CheckList items={apiVsService.api} />
            <p>例えばGoogleのMediaPipe Pose Landmarkerは、画像や動画から身体の33点の位置を推定します。点の位置そのものは、専門的な評価や安全な指導の根拠にはなりません。</p>
          </article>
          <article className={styles.card}>
            <p className={styles.cardKicker}>PRODUCTION FEATURE</p>
            <h3>サービスの機能として必要になるもの</h3>
            <CheckList items={apiVsService.service} />
          </article>
        </div>
        <p className={styles.notice}>回数を数える、骨格を重ねて表示するといった用途は、既製のSDKで足りることがあります。その場合は導入方法の比較からご相談いただけます。</p>
      </Section>

      <Section
        id="outputs"
        code="03 / OUTPUTS"
        title="必要な出力から、開発する機能を決めます"
        lead="同じ「動画解析」でも、動きを振り返るのか、個別に助言するのか、継続して比べるのかで、必要な処理と画面が変わります。"
        tone="toned"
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
        <p className={styles.caption}>応用例は開発に対応できる用途の例であり、顧客への導入実績ではありません。長い録画から確認すべき場面を探す場面抽出にも対応します。人物の追跡、姿勢の推定、説明文の生成はそれぞれ別の処理です。どれが必要かを最初に合意します。</p>
      </Section>

      <Section
        id="coaching"
        code="04 / AI COACHING"
        title="AIコーチング・個別フィードバックを設計します"
        lead="自社アプリでは、姿勢の情報と動画をマルチモーダルAIで解析し、競技ごとの観点で改善点と練習の提案を返しています。その経験をもとに、フィードバックの中身と届け方を設計します。"
      >
        <CheckList items={coaching} />
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/ai-coaching-app-development" data-track="insight_click" data-location="content" data-guide="ai-coaching-app-development">AIコーチング機能の開発で決めることを読む <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className="text-link" href="/cases/ai-sports-trainer#architecture" data-track="case_study_click" data-location="content">自社アプリの処理設計を見る <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section
        id="motion"
        code="05 / CONDITIONS"
        title="撮り方と、判断したいことを先にそろえます"
        lead="姿勢推定・骨格推定・動作解析のご相談はこのページで承ります。専門的な仕様書は不要です。次の項目を分かる範囲で文章にしていただければ、必要な検証と開発の範囲を整理できます。"
        tone="toned"
      >
        <div className={styles.grid3}>
          {conditions.map((item) => (
            <article className={styles.card} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <p className={styles.caption}>医療上の診断、指導による上達の効果、あらゆる条件での認識を保証するものではありません。専門的な計測精度が必要な用途は、撮影条件と評価方法を決めたうえで別途確かめます。</p>
      </Section>

      <Section
        id="scope"
        code="06 / INTEGRATION"
        title="既存のアプリや業務システムに組み込みます"
        lead="解析の部分だけ、または受付から結果の画面まで一括でも対応します。公開APIの販売ではなく、貴社のサービスに合わせた個別の組み込みです。見積もりでは、どこまでを当社が担当するかを明確にします。"
      >
        <CheckList items={scope} />
        <p className={styles.notice}><strong>標準の範囲に含まないもの：</strong>カメラなどの機器の選定・設置、現地での常時監視、リアルタイムでの設備制御、複数人の本人識別。必要な場合は、対応体制を含めて個別に可否を確認します。</p>
        <ConsultBand id={id} text="解析処理だけを依頼したい場合も、画面まで一括で依頼したい場合もご相談ください。" label="既存サービスへの組み込みを相談する" />
      </Section>

      <Section
        id="evaluation"
        code="07 / QUALITY"
        title="分析の品質を、段階ごとに分けて確かめます"
        lead="評価の基準とデータを先に合意し、同じ手順で再確認できる記録を残します。デモの1本がうまくいったことや、処理が完了した件数だけで、本番の品質を判断しません。"
        tone="toned"
      >
        <CheckList items={evaluation} />
        <p className={styles.caption}>
          自社アプリでの評価の具体例は<Link className="subtle-link" href="/cases/ai-sports-trainer#quality-evaluation" data-track="case_study_click" data-location="content">分析結果を公開するための評価設計</Link>で紹介しています。
        </p>
      </Section>

      <Section
        id="cost"
        code="08 / LATENCY & COST"
        title="処理時間と原価を、公開前に設計します"
        lead="動画のAI解析は、画像や文章より時間と費用がかかります。利用者が待てる時間と、プランの価格で続けられる原価を、開発の段階で決めます。"
      >
        <CheckList items={cost} />
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/ai-app-running-cost" data-track="insight_click" data-location="content" data-guide="ai-app-running-cost">AIアプリの運用費と1件当たりの原価を読む <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section
        id="pricing"
        code="09 / PRICING"
        title="開発費用について"
        lead="動画解析の本開発や既存サービスへの組み込みは、条件を確認して個別に見積もります。撮影条件などに不確実性が大きい場合に限り、先に検証をご提案します。"
        tone="toned"
      >
        <ImageVideoPricing
          id={id}
          factors={[
            "動画の長さと本数、同時に処理する件数、必要な応答時間",
            "映る人数と撮影条件、取り出す情報やフィードバックの種類",
            "評価データの準備、正解付けの量、専門家の確認、許容できる誤り",
            "画面、確認・修正の機能、既存の会員・課金・システムとの連携、運用の分担",
          ]}
          validationLabel="手元の動画で検証する範囲を相談する"
        />
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/ai-video-analysis-poc-cost" data-track="insight_click" data-location="content" data-guide="ai-video-analysis-poc-cost">動画解析の費用と見積もりの見方 <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className="text-link" href="/insights/ai-video-analysis-development-request" data-track="insight_click" data-location="content" data-guide="ai-video-analysis-development-request">動画解析の依頼前に整理する条件 <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section id="process" code="10 / PROCESS" title="映像の目的を確認し、必要な段階から進めます" tone="dark">
        <ProcessSteps steps={steps} />
        <p className={styles.notice}>代表エンジニアが、撮影条件の整理から解析・画面の実装、公開後の改善まで直接担当します。既存の開発チームや業界SaaSの開発会社と分担し、解析とフィードバックの部分だけを担当することもできます。</p>
      </Section>

      <Section id="faq" code="11 / FAQ" title="動画解析AIの開発でよくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="related" code="12 / RELATED" title="あわせて確認できるページ" tone="toned">
        <RelatedLinks
          links={[
            { href: "/cases/ai-sports-trainer", label: "AIスポーツトレーナーの開発・運用事例", note: "処理設計・評価・原価・課金まで", track: "case_study_click" },
            { href: "/insights/ai-coaching-app-development", label: "AIコーチング機能の開発で決めること", track: "insight_click", guide: "ai-coaching-app-development" },
            { href: "/insights/ai-video-analysis-development-request", label: "動画解析の依頼前に整理する条件", track: "insight_click", guide: "ai-video-analysis-development-request" },
            { href: "/insights/ai-video-analysis-poc-cost", label: "動画解析の費用と見積もりの見方", track: "insight_click", guide: "ai-video-analysis-poc-cost" },
            { href: "/ai-development/ai-app-development", label: "既存アプリ・SaaSへのAI機能の組み込み", note: "会員・課金・管理画面との接続" },
            { href: "/ai-development", label: "AI・新サービス開発の全体像", note: "4つの専門分野と開発の進め方" },
          ]}
        />
      </Section>

      <SpecialistContact
        id={id}
        code="13 / CONSULTATION"
        heading="どんな映像から、何を利用者に返したいですか"
        lead="撮影方法、対象となる動作や場面、必要な出力やフィードバック、現在のサービスやシステムを文章でお知らせください。業種を問わずご相談いただけます。"
        points={["初回に動画を添付する必要はありません", "解析部分だけの依頼にも対応します", "検証が必要かどうかも含めてご提案します", "代表エンジニアが内容を確認してご連絡します"]}
      />
    </SpecialistShell>
  )
}
