import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import {
  CheckList,
  ConsultBand,
  FaqList,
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

const id = "mvp-development" as const

export const metadata: Metadata = specialistMetadata(id)

const target = [
  { kicker: "WHO", title: "誰に試してもらうか", text: "既存の顧客、取引先、会員など、最初に使ってもらう相手と、その人に声をかけられる担当者を決めます。" },
  { kicker: "WHEN", title: "どの場面で使うか", text: "利用者がどんな状況でサービスを開き、何を入力し、何を受け取れば役に立つかを具体的にします。" },
  { kicker: "VALUE", title: "何ができれば価値があるか", text: "中心となる機能を一つに絞り、それが使われたら次の投資を判断できる状態を定義します。" },
] as const

const stages = [
  { kicker: "PROTOTYPE", title: "試作品", text: "画面の流れや見た目を確かめるためのもの。実際のデータを扱わず、社内の確認や関係者への説明に使います。" },
  { kicker: "TECHNICAL PoC", title: "技術検証（PoC）", text: "AIなどの技術が、自社のデータで使えるかを確かめるもの。利用者が使う画面や運用は含みません。" },
  { kicker: "MVP", title: "公開するMVP", text: "実際の利用者が中心機能を使い、運営者が利用状況を確認できる製品。ログイン、管理、計測まで備えます。" },
] as const

const validation = [
  { title: "初回の利用", text: "招待した相手のうち、どれだけが登録し、最初の操作まで進んだか。" },
  { title: "中心機能の完了", text: "サービスの価値となる操作を、最後までやり遂げられたか。" },
  { title: "繰り返しの利用", text: "一度で終わらず、必要な場面でもう一度使われているか。" },
  { title: "支払う意思", text: "有料化の案内や見積もりに対して、どんな反応があるか。" },
  { title: "運営の手間", text: "問い合わせ対応や手作業が、続けられる量に収まっているか。" },
] as const

const steps = [
  ["概要の相談（無料）", "対象の顧客、解決したい課題、試したい中心機能を伺い、標準範囲に収まるかをお伝えします。"],
  ["仮説と範囲の決定", "誰に何を試してもらい、何を確かめるかを決め、作る機能と作らない機能を分けます。"],
  ["画面と受入条件の合意", "主要な画面の流れ、管理と計測の範囲、完成とみなす条件を合意します。"],
  ["実装と試用", "中心機能を実装し、社内や少数の利用者で試しながら、公開に必要な修正をします。"],
  ["公開と計測", "公開の手順を整え、合意した指標を計測できる状態で利用を始めます。"],
  ["次の投資判断", "利用状況と運営の手間を振り返り、追加開発、方向の見直し、終了を判断します。"],
] as const

const faqs = [
  { q: "MVPとは何ですか？", a: "新しいサービスの中心的な価値を、実際の利用者に試してもらうための最小の製品です。見せるだけの画面でなく、利用者が中心機能を使い、運営側が利用状況を確認できる状態を目指します。" },
  { q: "Webサービスの参考価格には何が含まれますか？", a: "中心機能を一つに絞ったWebサービス、認証、管理画面、利用計測、運用手順と改善計画です。課金の要否は事前に確認します。両OSアプリや複雑な外部連携などは別途見積もります。" },
  { q: "社内にエンジニアがいなくても依頼できますか？", a: "はい。貴社には事業判断、試用する顧客との調整、業務上の正解の確認をお願いします。Cyber Knockは設計・実装・技術評価と運用手順の作成を担当し、公開後の問い合わせや保守の分担も事前に決めます。" },
  { q: "AIを使う新サービスでも、最初から開発できますか？", a: "用途と方式が明確ならMVP実装から進められます。画像や動画で期待する結果が出るかなど、不確実性が高い部分だけ先に有償で検証する場合があります。すべての案件にPoCを追加するわけではありません。" },
  { q: "MVPの後も、そのまま追加開発できますか？", a: "追加開発・運用改善をご相談いただけます。初期に公開後の変更を見据えた構成と引き継ぎ資料を整えますが、必要な機能や利用規模が変われば、改修範囲と費用を改めて見積もります。売上や事業化の成功を保証するものではありません。" },
] as const

export default function MvpDevelopmentPage() {
  return (
    <SpecialistShell id={id}>
      <SpecialistHero
        id={id}
        eyebrow="MVP & NEW SERVICE DEVELOPMENT"
        headline="新しいサービスを顧客が試せる形に。"
        body="中心機能を一つに絞ったWebサービスを企画・開発。AIを使わない新規事業にも対応します。"
        primaryLabel="無料で開発相談する"
        secondary={{ label: "標準プランの範囲を見る", href: "#scope" }}
        note="初回相談無料・全国オンライン対応"
        visual={
          <figure className={styles.concept} aria-label="MVPの構成例">
            <div className={styles.stageHead}><span>STRUCTURE EXAMPLE</span><strong>構成例（実際の画面ではありません）</strong></div>
            <ol className={styles.conceptRows}>
              <li><span>01 / 利用者</span><div><strong>登録して、中心機能を使う</strong><p>招待やWebから登録し、サービスの価値となる操作を行う</p></div></li>
              <li><span>02 / 中心機能</span><div><strong>入力から結果までを一つに絞る</strong><p>予約、見積、記録、相談の受付など、事業ごとに異なる</p></div></li>
              <li><span>03 / 運営者</span><div><strong>管理画面で利用者と内容を確認</strong><p>登録者の管理、問い合わせへの対応、設定の変更</p></div></li>
              <li><span>04 / 計測</span><div><strong>使われ方を数字で振り返る</strong><p>初回利用、中心機能の完了、再利用などを記録</p></div></li>
            </ol>
            <figcaption className={styles.stageCaption}>実際に作る画面と機能は、事業の内容に合わせて合意します。</figcaption>
          </figure>
        }
      />

      <Section
        id="target"
        code="01 / TARGET"
        title="最初に試してもらう相手から、つくるものを決めます"
        lead="機能の一覧から考えると、範囲は広がりがちです。誰に何を試してもらうかを先に決めることで、最初の開発を事業の判断に必要な範囲に絞れます。"
      >
        <div className={styles.grid3}>
          {target.map((item) => (
            <article className={styles.card} key={item.title}>
              <p className={styles.cardKicker}>{item.kicker}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <p className={styles.caption}>試してもらう相手への声かけと、事業としての判断は貴社にお願いしています。相手がまだ決まっていない場合は、最初に確かめることを相談で整理します。</p>
      </Section>

      <Section
        id="scope"
        code="02 / STANDARD SCOPE"
        title="標準プランは、中心機能を一つに絞ったWebサービスです"
        lead="含むもの、着手前に確認すること、別途見積もりになるものを分けてお示しします。合意した範囲を超える場合は、費用と日程を合意してから進めます。"
        tone="toned"
      >
        <div className={styles.compare}>
          <div>
            <h3><span>INCLUDED</span>標準に含むもの</h3>
            <ul>{mvpPlan.includes.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3><span>CONFIRM</span>着手前に確認すること</h3>
            <ul>
              <li>課金の要否と決済の方法</li>
              <li>利用者の種類と権限</li>
              <li>扱うデータと保管の方法</li>
              <li>公開先と公開の時期</li>
            </ul>
          </div>
          <div>
            <h3><span>SEPARATE</span>別途見積もり</h3>
            <ul>
              <li>iOS・Androidのアプリ</li>
              <li>複雑な外部システム連携</li>
              <li>大規模なデータ移行</li>
              <li>合意範囲を超える機能</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section
        id="difference"
        code="03 / WHAT TO BUILD"
        title="試作品・技術検証・公開するMVPの違い"
        lead="目的によって、作るものと費用が大きく変わります。このページで扱うのは、実際の利用者に使ってもらう「公開するMVP」です。"
      >
        <div className={styles.grid3}>
          {stages.map((item) => (
            <article className={styles.card} key={item.title}>
              <p className={styles.cardKicker}>{item.kicker}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="example"
        code="04 / ON DELIVERY"
        title="完成したときに、利用者と運営者ができること"
        lead="社内にIT担当者がいなくても判断できるよう、引き渡し時点で何ができるかを先に決めます。以下は構成の例で、実際の仕様は事業ごとに合意します。"
        tone="toned"
      >
        <div className={styles.grid2}>
          <article className={styles.card}>
            <p className={styles.cardKicker}>FOR USERS</p>
            <h3>利用者ができること</h3>
            <CheckList items={["登録・ログインして、自分の情報を管理する", "中心機能を使い、結果を受け取る", "過去の利用や結果を見返す", "困ったときに問い合わせる"]} />
          </article>
          <article className={styles.card}>
            <p className={styles.cardKicker}>FOR OPERATORS</p>
            <h3>運営者ができること</h3>
            <CheckList items={["管理画面で利用者と登録内容を確認する", "合意した指標で利用状況を振り返る", "運用手順に沿って日々の対応を行う", "改善計画をもとに次の開発を判断する"]} />
          </article>
        </div>
      </Section>

      <Section
        id="proof"
        code="05 / OUR PRODUCTS"
        title="自社サービスを、企画から公開・運用まで担当しています"
        lead="受託案件の非公開情報ではなく、自社で企画・開発し、公開後も運用している2つのアプリです。ログイン、課金、利用計測、公開後の改善までを自社で行っています。"
      >
        <div className={styles.grid2}>
          <article className={`${styles.proof} ${styles.proofCompact}`}>
            <div>
              <div className={styles.proofTop}><span>PRODUCT 01</span><small>iOS・Android</small></div>
              <h3>AIスポーツトレーナー</h3>
              <div className={styles.prose}><p>動画の解析結果を、練習につながる説明として届けるアプリ。企画、画面、クラウド、課金、公開後の改善を担当しています。</p></div>
              <div className={styles.linkStack}>
                <Link className="text-link" href="/cases/ai-sports-trainer" data-track="case_study_click" data-location="case_study">開発・運用事例を読む <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
            <ul className={styles.proofMedia} style={{ ["--cols" as string]: 1 }}>
              <li><img src="/images/cases/03-training.png" width={333} height={720} loading="lazy" decoding="async" alt="AIスポーツトレーナーの練習メニュー提案画面" /></li>
            </ul>
          </article>
          <article className={`${styles.proof} ${styles.proofCompact}`}>
            <div>
              <div className={styles.proofTop}><span>PRODUCT 02</span><small>iOS・Android・Web</small></div>
              <h3>コレステAI</h3>
              <div className={styles.prose}><p>食事の写真や検査の数値を記録し、生活習慣の振り返りを支援するアプリ。サブスクリプション課金と公開後の改善まで運用しています。</p></div>
              <div className={styles.linkStack}>
                <a className="text-link" href={site.cholesteUrl} target="_blank" rel="noopener">公式サイト <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
                <div className={styles.storeRow}>
                  <a href={site.cholesteAppStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="app_store">App Store <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
                  <a href={site.cholesteGooglePlay} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case_study" data-store="google_play">Google Play <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a>
                </div>
              </div>
            </div>
            <ul className={styles.proofMedia} style={{ ["--cols" as string]: 1 }}>
              <li><figure><img src="/images/product/choleste-store-lab-history.webp" srcSet="/images/product/choleste-store-lab-history-400.webp 400w, /images/product/choleste-store-lab-history.webp 804w" sizes="(max-width: 600px) 45vw, 200px" width={804} height={1748} loading="lazy" decoding="async" alt="コレステAIの検査履歴を紹介するApp Store掲載画像" /><figcaption>App Store掲載画像</figcaption></figure></li>
            </ul>
          </article>
        </div>
        <p className={styles.caption}>利用者数や売上などの数値は掲載していません。両アプリは開発・運用の経験を示すもので、受託案件の成果を示すものではありません。</p>
      </Section>

      <Section
        id="validation"
        code="06 / VALIDATION"
        title="公開後に何を確かめるかを、開発前に決めます"
        lead="MVPは、作ったあとに判断するための製品です。次の中から事業の判断に必要な指標を選び、計測できる状態で公開します。目標の数値は案件ごとに合意します。"
        tone="toned"
      >
        <CheckList items={validation} />
        <p className={styles.caption}>集客や検索順位、売上の成果を保証するものではありません。試してもらう相手への案内は貴社と一緒に計画します。</p>
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/mvp-scope-validation" data-track="insight_click" data-location="content" data-guide="mvp-scope-validation">MVPで作る範囲と検証する指標を読む <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section
        id="pricing"
        code="07 / PRICING"
        title="開発費用について"
        lead="中心機能、データや外部連携、確認の日程を伺ったうえで、範囲と費用、期間をお見積もりします。一律の最短期間はお約束していません。"
      >
        <div className={styles.priceLayout}>
          <article className={styles.priceMain}>
            <h3>新規事業MVP開発（Webサービス）</h3>
            <p className={styles.priceFigure}>{mvpPlan.range}<small>（税別）</small></p>
            <p className={styles.priceSub}>参考価格：中心機能1つのWebサービスの例</p>
            <dl className={styles.terms}>
              <div><dt>標準に含むもの</dt><dd>{mvpPlan.includes.join("、")}。</dd></div>
              <div><dt>事前に確認</dt><dd>{mvpPlan.confirm}</dd></div>
              <div><dt>別途見積もり</dt><dd>{mvpPlan.separate}</dd></div>
            </dl>
          </article>
          <div className={styles.priceSide}>
            <article className={styles.miniPrice}>
              <h3>費用が変わる主な条件</h3>
              <ul className={styles.factors}>
                {["中心機能の複雑さと画面の数", "ログインする人の種類と権限", "決済や外部サービスとの連携", "扱うデータの量と移行の有無"].map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}
              </ul>
            </article>
            <article className={styles.miniPrice}>
              <h3>公開後にかかる費用</h3>
              <p>サーバーやAIの利用料、保守、問い合わせ対応、追加開発は開発費とは別です。誰が何を担当するかと費用の目安を、開始前に合意します。</p>
            </article>
            <article className={styles.miniPrice}>
              <h3>AIを使う部分に不確実性がある場合</h3>
              <p>必要な部分に限り、{practicalityAssessment.name}や本格PoCで先に確かめることがあります。</p>
            </article>
          </div>
        </div>
        <p className={styles.notice}>上記は中心機能を一つに絞ったWebサービスの税別参考価格帯です。固定料金や上限額ではなく、機能・規模・受入条件に応じて個別にお見積もりします。</p>
        <div className={styles.linkStack}>
          <Link className="text-link" href="/insights/mvp-development-cost" data-track="insight_click" data-location="content" data-guide="mvp-development-cost">MVP開発の費用と含まれる範囲を読む <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ConsultBand id={id} text="試したい中心機能が決まっていれば、標準範囲に収まるかをお伝えできます。" label="開発範囲と費用を相談する" />
      </Section>

      <Section id="process" code="08 / PROCESS" title="最小の範囲を合意し、使える状態で公開します" tone="dark">
        <ProcessSteps steps={steps} />
        <div className={styles.roles}>
          <div>
            <h3>貴社にお願いすること</h3>
            <ul>
              <li>事業としての判断と、優先順位の決定</li>
              <li>試してもらう顧客や関係者との調整</li>
              <li>業務上の正しい結果や表現の確認</li>
            </ul>
          </div>
          <div>
            <h3>Cyber Knockが担当すること</h3>
            <ul>
              <li>機能の整理、画面と構成の設計、実装</li>
              <li>技術的な評価と、受入条件に沿った確認</li>
              <li>公開・運用の手順と改善計画の作成</li>
            </ul>
          </div>
        </div>
        <p className={styles.notice}>社内に開発担当者がいなくても進められます。公開後の問い合わせ対応や保守をどちらが担うかと、その費用は開始前に合意します。</p>
      </Section>

      <Section
        id="handover"
        code="09 / HANDOVER"
        title="納品時に残るものと、その後の開発"
        tone="toned"
      >
        <div className={styles.grid3}>
          <article className={styles.card}>
            <p className={styles.cardKicker}>DELIVERABLES</p>
            <h3>納品時に残るもの</h3>
            <p>合意した要件、動くWebサービス、計測の設定、運用の手順、次に改善する候補をまとめた計画をお渡しします。</p>
          </article>
          <article className={styles.card}>
            <p className={styles.cardKicker}>CONTRACT</p>
            <h3>契約と成果物の扱い</h3>
            <p>契約の形式（準委任・請負）、秘密保持、成果物と知的財産権の扱いは、着手前に契約書で定めます。</p>
          </article>
          <article className={styles.card}>
            <p className={styles.cardKicker}>NEXT</p>
            <h3>追加開発と引き継ぎ</h3>
            <p>公開後の追加開発や運用改善も継続してご相談いただけます。社内チームや別の開発会社へ引き継ぐ場合は、引き継ぐ資料の範囲を事前に決めます。</p>
          </article>
        </div>
      </Section>

      <Section id="faq" code="10 / FAQ" title="MVP開発のよくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="related" code="11 / RELATED" title="あわせて確認できるページ" tone="toned">
        <RelatedLinks
          links={[
            { href: "/ai-development", label: "AI・新サービス開発の全体像", note: "4つの専門分野と開発の進め方" },
            { href: "/ai-development/ai-app-development", label: "AIを使うアプリの開発", note: "写真・動画・文章を扱うAI機能とアプリ" },
            { href: "/insights/mvp-development-cost", label: "MVP開発の費用と含まれる範囲", track: "insight_click", guide: "mvp-development-cost" },
            { href: "/insights/mvp-scope-validation", label: "MVPで作る範囲と検証する指標", track: "insight_click", guide: "mvp-scope-validation" },
            { href: "/cases/ai-sports-trainer", label: "自社プロダクトの開発・運用事例", track: "case_study_click" },
            { href: "/services/business-systems", label: "社内向けの業務システム開発", note: "社内の台帳・承認・管理の仕組み" },
          ]}
        />
      </Section>

      <SpecialistContact
        id={id}
        code="12 / CONSULTATION"
        heading="どんな顧客に、何を試してもらいたいですか"
        lead="対象の顧客、解決したい課題、試したい中心機能、試用できる相手の有無、希望時期と予算帯を分かる範囲でお知らせください。"
        points={["AIを使わない新サービスも対象です", "社内にIT担当者がいなくても相談できます", "標準範囲に収まるかを最初にお伝えします", "代表エンジニアが内容を確認してご連絡します"]}
      />
    </SpecialistShell>
  )
}
