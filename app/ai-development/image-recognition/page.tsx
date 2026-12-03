import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import {
  CheckList,
  ConsultBand,
  FaqList,
  FlowCases,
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
import { site } from "@/lib/site"

const id = "image-recognition" as const

export const metadata: Metadata = specialistMetadata(id)

const outcomes = [
  {
    kicker: "EXTRACT",
    title: "写真から項目を読み取り、記録に残す",
    rows: [
      ["入力", "現場や利用者がスマートフォンで撮った写真"],
      ["AI", "必要な項目を読み取り、形式をそろえる"],
      ["人の確認", "読めない項目や不確かな値だけを確認・修正"],
      ["保存・連携", "記録として保存し、一覧や帳票で使う"],
    ],
  },
  {
    kicker: "CLASSIFY",
    title: "写真を分類し、足りない写真を知らせる",
    rows: [
      ["入力", "1件の作業や案件で撮った複数の写真"],
      ["AI", "写っている対象や工程の候補で分類する"],
      ["人の確認", "担当者が分類を確かめ、不足している写真を撮り足す"],
      ["保存・連携", "案件や記録と紐付けて保存する"],
    ],
  },
  {
    kicker: "REPORT",
    title: "写真と記録から、レポートの下書きをつくる",
    rows: [
      ["入力", "分類済みの写真と、入力済みの数値やメモ"],
      ["AI", "決めた様式に沿って説明文の下書きをつくる"],
      ["人の確認", "担当者が訂正し、承認してから確定する"],
      ["保存・連携", "既存の帳票や報告の形式で出力する"],
    ],
  },
] as const

const fieldPhotoFlow = [
  { title: "写真の受付と分類", text: "1件の点検や作業で撮った写真を受け付け、対象や工程ごとの候補に分類します。" },
  { title: "必要な写真の不足確認", text: "様式で求められる写真がそろっているかを確かめ、足りない写真を撮影者に知らせます。" },
  { title: "記録との紐付け", text: "写真を案件・設備・項目などの既存の記録に紐付け、どの写真がどの記載の根拠かを残します。" },
  { title: "説明文の下書き", text: "写真と入力済みの記録から、決めた様式に沿った説明文の下書きをつくります。" },
  { title: "担当者による訂正と承認", text: "下書きと分類は担当者が確認・訂正し、承認してから確定します。修正の内容は改善に使います。" },
  { title: "帳票への出力", text: "確定した内容を、既存の提出様式や帳票の形式で出力・連携します。" },
] as const

const inputChecks = [
  { title: "照明と明るさ", text: "屋内・屋外、時間帯、影や反射で読み取りやすさが変わります。" },
  { title: "撮影の角度と距離", text: "対象がどの大きさで写れば判断できるか、撮り方の案内が必要かを確認します。" },
  { title: "対象の種類と見分けにくさ", text: "似た対象や、初めて見る種類が来たときの扱いを決めます。" },
  { title: "ぼけ・欠け・写り込み", text: "対象の一部が切れている、別の物が写っている画像を評価に含めます。" },
  { title: "画像の形式と大きさ", text: "端末やカメラごとの違い、送信できる容量、保存する解像度を決めます。" },
  { title: "現場で実際に起きる失敗例", text: "条件の良い画像だけで判断せず、うまくいかない例も集めて確かめます。" },
] as const

const methods = [
  {
    kicker: "OPTION 01",
    title: "既存のAI・APIを使う",
    fit: "文字の読み取り、一般的な物の識別、画像の説明など、汎用のAIで足りる用途。",
    prepare: "評価に使う画像と、正しい結果の例。",
    note: "学習の費用がかからない一方、利用量に応じたAIの利用料が継続して発生します。",
  },
  {
    kicker: "OPTION 02",
    title: "画像処理と業務ルールを組み合わせる",
    fit: "読み取った値を台帳と照合する、範囲外の値を保留するなど、判断の基準が決まっている用途。",
    prepare: "照合に使うマスタや、業務上のルール。",
    note: "AIの出力をそのまま使わず、ルールで確かめることで、人が確認する件数を絞れます。",
  },
  {
    kicker: "OPTION 03",
    title: "独自に学習したモデルを使う",
    fit: "汎用のAIでは見分けられない、自社固有の対象や状態を扱う用途。",
    prepare: "十分な量の画像と、正解付けの作業、評価用に分けたデータ。",
    note: "データの準備と評価に費用と期間がかかります。必要性を確かめてから提案します。",
  },
] as const

const delivery = [
  { title: "画像の受付と前処理", text: "撮影・アップロード画面、向きや大きさの補正、条件外の画像の案内。" },
  { title: "AIの結果を確認する画面", text: "読み取った値と元の画像を並べ、不確かな項目を目立たせます。" },
  { title: "修正と確定", text: "担当者が修正して確定し、誰がいつ確定したかを残します。" },
  { title: "保存と連携", text: "結果を保存し、CSVやAPIで既存のシステムへ受け渡します。" },
  { title: "権限と記録", text: "閲覧・修正できる人の範囲と、処理の記録を設計します。" },
  { title: "利用状況と費用の確認", text: "処理件数、保留の内訳、AIの利用料を確認できるようにします。" },
] as const

const steps = [
  ["概要の相談（無料）", "対象の画像、取り出したい項目、結果の使い道を伺い、実現の見通しをお伝えします。"],
  ["データと合格条件の合意", "評価に使う画像、正しい結果の決め方、取り扱いと削除の手順、費用を合意します。"],
  ["必要な場合だけ検証", "画像の条件で結果が大きく変わる部分を、合意したデータで先に確かめます。"],
  ["アプリ・連携の開発", "受付、確認・修正、保存、既存システムとの連携を、必要な範囲で実装します。"],
  ["受入と運用", "合意した評価方法で確認して引き渡し、運用中の保留や費用を見ながら改善します。"],
] as const

const faqs = [
  { q: "画像認識と画像解析のどちらを依頼すればよいですか？", a: "名称を決めていただく必要はありません。画像から何を取り出し、誰が何に使うかを教えてください。文字の読取、対象物の分類、画像と数値を合わせた説明など、必要な処理と確認方法を整理します。" },
  { q: "学習用の画像を大量に用意する必要がありますか？", a: "用途によります。既存のAIや画像処理で対応できるかを先に確認します。独自学習が必要な場合は、データ量、正解付け、評価方法と費用を別途ご相談します。少ない素材での判定結果を、あらゆる画像への性能保証には使いません。" },
  { q: "画像の認識精度は何％ですか？", a: "対象、撮影条件、何を正解とするかによって変わるため、一律の数値はご案内していません。誤検出・見逃し、読めない項目、確認や修正の負担を、合意した画像と評価方法で確認します。" },
  { q: "事前検証ではどこまで確認できますか？", a: "標準判定は画像50枚以内に加え、最大30評価単位、1用途・1種類の入力・1種類の出力、最大2方式という条件があります。判定単位と納品物を先に確認して固定見積を提示します。画面開発や本番連携は別途です。" },
  { q: "点検写真から報告書を自動で作れますか？", a: "写真の分類、必要な写真の不足確認、説明文の下書きまでをAIで支援し、担当者が訂正・承認して確定する構成をご提案しています。現時点で法人の導入実績はないため、対象の写真と提出様式で使える条件を確かめる有償検証から始めます。合否や安全性の判定をAIに任せる用途は標準範囲に含みません。" },
  { q: "注文書や帳票を読み取って社内システムへ登録したい場合も相談できますか？", a: "はい。転記や受発注の業務改善が中心の場合は、AI導入・業務自動化の窓口で、現在の確認手順や既存ツールとの連携から整理します。自社サービスに画像AIを組み込む場合は、このページからご相談ください。" },
] as const

const storeImages = [
  { src: "/images/product/choleste-store-meal-analysis.webp", alt: "食事写真の分析例を紹介するコレステAIのApp Store掲載画像", caption: "App Store掲載画像・食事分析例" },
  { src: "/images/product/choleste-store-lipid-report.webp", alt: "コレステAIの脂質レポートを紹介するApp Store掲載画像", caption: "App Store掲載画像・分析例" },
  { src: "/images/product/choleste-store-lab-history.webp", alt: "コレステAIの検査履歴を紹介するApp Store掲載画像", caption: "App Store掲載画像・履歴例" },
] as const

/** Preserve full-resolution originals and select smaller derivatives at the rendered size. */
function storeSrcSet(src: string) {
  return `${src.replace(/\.webp$/, "-400.webp")} 400w, ${src.replace(/\.webp$/, "-480.webp")} 480w, ${src} 804w`
}

export default function ImageRecognitionPage() {
  return (
    <SpecialistShell id={id}>
      <SpecialistHero
        id={id}
        eyebrow="IMAGE RECOGNITION DEVELOPMENT"
        headline="写真を、確認済みの記録とレポートへ。"
        body="写真からの情報抽出・分類から、人の確認、記録・レポート作成、既存システムとの連携まで開発します。"
        primaryLabel="画像AIの開発範囲を相談する"
        secondary={{ label: "公開中のアプリ画面を見る", href: "#proof" }}
        proofLine={<><strong>自社AIアプリの画像分析・継続運用</strong><span>／</span><Link href="/insights/image-ai-evaluation-data" data-track="insight_click" data-location="hero" data-guide="image-ai-evaluation-data">評価データ・検収条件の決め方</Link></>}
        note="初回の適合確認・概算は無料。データ検証・詳細設計は範囲と費用を合意して実施します。"
        visual={
          <figure className={styles.stage} aria-label="画像AIを使う自社アプリの紹介画像">
            <div className={styles.stageHead}><span>FIRST-PARTY PRODUCT</span><strong>コレステAI（自社開発）</strong></div>
            <div className={styles.shots}>
              <figure className={styles.shot}>
                <img src={storeImages[0].src} srcSet={storeSrcSet(storeImages[0].src)} sizes="(max-width: 600px) 40vw, 200px" width={804} height={1748} loading="eager" fetchPriority="high" decoding="async" alt={storeImages[0].alt} />
                <figcaption>写真の分析例</figcaption>
              </figure>
              <figure className={styles.shot}>
                <img src={storeImages[2].src} srcSet={storeSrcSet(storeImages[2].src)} sizes="(max-width: 600px) 40vw, 200px" width={804} height={1748} loading="eager" fetchPriority="low" decoding="async" alt={storeImages[2].alt} />
                <figcaption>記録の履歴例</figcaption>
              </figure>
            </div>
            <figcaption className={styles.stageCaption}>
              <strong>App Store掲載画像・分析例</strong>
              画像内のスコアや数値は表示例です。検査値や認識精度、医療上の効果を示すものではありません。
            </figcaption>
          </figure>
        }
      />

      <Section
        id="outcomes"
        code="01 / OUTCOMES"
        title="読み取ったあとに、何をしたいかを決めます"
        lead="画像AIの価値は、読み取った結果が記録や業務の判断に使われてはじめて生まれます。画像モデルの名前ではなく、確認する担当者の作業がどう変わるかから、入力・人の確認・保存・連携先までを設計します。"
      >
        <FlowCases cases={outcomes} />
        <p className={styles.caption}>上記は開発に対応できる構成の例です。顧客への導入実績として掲載しているものではありません。</p>
      </Section>

      <Section
        id="proof"
        code="02 / OUR PRODUCT"
        title="画像の入力から記録まで、公開中のアプリで実装しています"
        lead="自社で企画・開発・運用している「コレステAI」は、食事の写真や健康診断の数値を扱うアプリです。画像と数値の入力を整理し、利用者が記録して見返せる形にしています。"
        tone="toned"
      >
        <div className={styles.split}>
          <div>
            <div className={styles.prose}>
              <p>写真と数値の入力をマルチモーダルAIで解析し、決めた形式の結果になっているかを検証してから表示しています。入力のばらつきを踏まえた出力の設計、医療行為に踏み込まない表現の制御、AIの利用料の見直し、サブスクリプション課金、公開後の改善まで、自社で運用しています。</p>
              <p>掲載している3枚はApp Storeの掲載画像で、機能の分析例を示したものです。食事と生活習慣の振り返りを支援するアプリであり、診断や治療の効果を示すものではありません。</p>
            </div>
            <div className={styles.linkStack}>
              <a className="text-link" href={site.cholesteUrl} target="_blank" rel="noopener">コレステAI公式サイト <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
              <div className={styles.storeRow}>
                <a href={site.cholesteAppStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="app_store">App Storeで確認 <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
                <a href={site.cholesteGooglePlay} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="google_play">Google Playで確認 <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
              </div>
            </div>
          </div>
          <ul className={styles.mediaRow} aria-label="コレステAIのApp Store掲載画像" tabIndex={0}>
            {storeImages.map((image) => (
              <li key={image.src}>
                <figure>
                  <img src={image.src} srcSet={storeSrcSet(image.src)} sizes="auto, (max-width: 600px) min(74vw, 240px), (max-width: 1100px) 29vw, 360px" width={804} height={1748} loading="lazy" decoding="async" alt={image.alt} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="input"
        code="03 / INPUT CONDITIONS"
        title="画像の条件をそろえ、失敗する場面も確かめます"
        lead="同じ対象でも、撮り方によって結果は変わります。評価には、条件の良い画像だけでなく、現場にある読み取りにくい画像も含めます。"
      >
        <CheckList items={inputChecks} />
        <p className={styles.caption}>大量の画像の整理や正解付けが必要な場合は、作業量を確認して別途お見積もりします。</p>
      </Section>

      <Section
        id="methods"
        code="04 / APPROACH"
        title="既存のAIで足りるか、独自の学習が必要か"
        lead="最初から独自のモデルを作るとは限りません。費用と運用の負担が小さい方法から、用途に合うかを確かめます。"
        tone="toned"
      >
        <div className={styles.grid3}>
          {methods.map((item) => (
            <article className={styles.card} key={item.title}>
              <p className={styles.cardKicker}>{item.kicker}</p>
              <h3>{item.title}</h3>
              <ol className={styles.flow}>
                <li><span>向いている用途</span>{item.fit}</li>
                <li><span>準備するもの</span>{item.prepare}</li>
                <li><span>費用の考え方</span>{item.note}</li>
              </ol>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="handling"
        code="05 / UNCERTAIN RESULTS"
        title="不確かな結果を、そのまま確定させない設計にします"
        lead="画像AIは、条件によって誤った結果を返すことがあります。誤りをゼロにすることは約束せず、誤りが業務に入り込まない流れを作ります。"
        tone="dark"
      >
        <CheckList
          items={[
            { title: "入力が足りないときは、撮り直しを案内する", text: "暗い、ぼけている、対象が切れているなどの理由を画面で伝えます。" },
            { title: "読み取れない項目は、保留として残す", text: "推測で埋めず、担当者が確認すべき項目として表示します。" },
            { title: "人が修正できる項目を用意する", text: "修正前後の値を残し、どの条件で誤りが起きるかを改善に使います。" },
            { title: "合意した方法で、誤りと手間を測る", text: "誤検出、見逃し、確認・修正にかかる時間を、合意した画像で確認します。" },
          ]}
        />
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/image-ai-evaluation-data" data-track="insight_click" data-location="content" data-guide="image-ai-evaluation-data">画像AIの評価データと検収基準の決め方を読む <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section
        id="delivery"
        code="06 / DELIVERY"
        title="確認画面と、業務で使うための連携を作ります"
        lead="読み取りの処理だけでなく、担当者が結果を確かめて使うまでの画面と連携を、見積もりの段階で明確にします。"
      >
        <CheckList items={delivery} />
        <p className={styles.notice}>
          <strong>注文書や帳票の転記が主な目的の場合：</strong>
          現在の確認手順や既存ツールとの連携から整理する<Link className="subtle-link" href="/services/business-automation" data-track="cta_click" data-location="content" data-service="business-automation">AI導入・業務自動化</Link>の窓口が適しています。
        </p>
        <ConsultBand id={id} text="読み取りたい項目と、結果を渡したい先が決まっていれば、開発範囲を整理できます。" label="開発範囲を相談する" />
      </Section>

      <Section
        id="field-photos"
        code="07 / FIELD PHOTOS"
        title="点検・現場写真のレポート作成を、一緒に検証できます"
        lead="点検や現場の写真から報告書を作る業務は、写真の分類・不足の確認・説明文の下書きにAIを使える可能性があります。現時点では法人での導入実績はなく、対象の業務と写真で有償検証から始める用途としてご案内しています。"
        tone="toned"
      >
        <CheckList items={fieldPhotoFlow} />
        <p className={styles.notice}>
          <strong>最終的な判定は担当者が行います。</strong>
          設備の危険性や合否をAIが自動で保証する用途は、標準の範囲に含みません。既存の点検SaaSや報告ツールで足りる場合は、その活用からご相談いただけます。
        </p>
        <ConsultBand id={id} text="写真の種類、提出する様式、今の確認手順が分かれば、検証する範囲を整理できます。" label="点検写真・業務レポートの検証を相談する" />
      </Section>

      <Section
        id="pricing"
        code="08 / PRICING"
        title="開発費用について"
        lead="画像AIの本開発やアプリへの組み込みは、条件を確認して個別に見積もります。画像の条件などに不確実性が大きい場合に限り、先に検証をご提案します。"
        tone="toned"
      >
        <ImageVideoPricing
          id={id}
          factors={[
            "対象の画像と、読み取りたい項目の種類",
            "画像の条件のばらつきと、正解データの準備",
            "保留・修正の画面、保存の形式、既存システムとの連携",
            "月間の処理枚数、処理時間、AIの利用料と運用の分担",
          ]}
          validationLabel="手元の画像で検証する範囲を相談する"
        />
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/image-recognition-ai-development-cost" data-track="insight_click" data-location="content" data-guide="image-recognition-ai-development-cost">画像認識AIの開発費用と発注条件を読む <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section id="process" code="09 / PROCESS" title="対象画像と使い方を確認し、必要な範囲から進めます" tone="dark">
        <ProcessSteps steps={steps} />
        <p className={styles.notice}>代表エンジニアが、画像の条件整理から確認画面・連携の実装、公開後の改善まで直接担当します。</p>
      </Section>

      <Section id="faq" code="10 / FAQ" title="画像認識AI開発のよくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="related" code="11 / RELATED" title="あわせて確認できるページ" tone="toned">
        <RelatedLinks
          links={[
            { href: "/ai-development", label: "AI・新サービス開発の全体像", note: "4つの専門分野と開発の進め方" },
            { href: "/ai-development/ai-app-development", label: "既存アプリ・SaaSへのAI機能の組み込み", note: "会員・課金・管理画面との接続" },
            { href: "/insights/image-recognition-ai-development-cost", label: "画像認識AIの開発費用と発注条件", track: "insight_click", guide: "image-recognition-ai-development-cost" },
            { href: "/insights/image-ai-evaluation-data", label: "画像AIの評価データと検収基準", track: "insight_click", guide: "image-ai-evaluation-data" },
            { href: "/services/business-automation", label: "帳票の読み取り・転記を含む業務自動化", note: "受発注・見積・報告の業務改善" },
            { href: site.cholesteUrl, label: "自社プロダクト「コレステAI」", note: "公式サイト（外部）", external: true },
          ]}
        />
      </Section>

      <SpecialistContact
        id={id}
        code="12 / CONSULTATION"
        heading="どんな写真から、どんな記録やレポートを作りたいですか"
        lead="画像の種類、取り出したい項目、現在の確認方法、結果を渡したい先（システム・帳票）、月間の枚数を分かる範囲でお知らせください。業種を問わずご相談いただけます。"
        points={["初回に画像を添付する必要はありません", "既存のAIで足りるかどうかから確認します", "アプリへの組み込みや既存システムとの連携も対象です", "代表エンジニアが内容を確認してご連絡します"]}
      />
    </SpecialistShell>
  )
}
