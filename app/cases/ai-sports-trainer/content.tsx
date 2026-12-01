import Link from "next/link"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import { ProductVisual } from "@/components/product-visual"
import { ChapterNav } from "@/components/chapter-nav"
import { site } from "@/lib/site"

const pipeline = [
  ["01", "受付と所有者の確認", "ログイン中の会員からの依頼だけを受け付け、動画の保存場所と所有者を確かめてから処理を始めます。"],
  ["02", "動画の確認と正規化", "形式と長さを確認し、解析に使える形へ変換します。条件を外れる動画は理由を返します。"],
  ["03", "姿勢推定", "MediaPipeなどで身体の点を推定します。主に1人の撮影を前提とし、複数の人物を検出した場合は最も大きく映る人物を対象にします。"],
  ["04", "マルチモーダルAIによる解析", "動画と姿勢の情報をもとに、競技ごとの観点で観察・評価・改善点を決めた形式で出力します。条件を満たす場合は、解析する区間を絞ります。"],
  ["05", "出力の検査", "必須項目、採点理由、根拠の有無を確かめます。条件を満たさない応答を検査し、一部の競技では映像から評価できなかった観点を点数として表示しない仕組みを実装しています。"],
  ["06", "保存と状態の管理", "受付・完了・失敗・未確定を台帳に記録します。処理の段階ごとに時間の上限を設け、超えた処理は中断します。"],
  ["07", "結果の表示", "評価、改善点、練習の提案を画面に届け、課題の進み具合の記録やAIチャットでの相談につなげます。"],
  ["08", "計測と改善", "解析の完了・失敗、フィードバックの評価、購入をイベントとして記録し、品質・原価・導線の改善に使います。"],
] as const

const feedbackDesign = [
  { kicker: "OBSERVE", title: "観察と解釈と提案を分ける", body: "映像から確認できた動き、そこから考えられること、次に試す練習を分けて出力します。映像で確かめられないことを、事実のように書かない設計です。" },
  { kicker: "CONTRACT", title: "競技ごとの出力の型", body: "競技ごとに評価する観点と出力の形式を決め、型を外れた応答や採点理由が欠けた応答は採用しません。表示の崩れと、根拠のない点数を防ぎます。" },
  { kicker: "ABSTAIN", title: "評価できない観点は点数にしない", body: "一部の競技では、画角や隠れで評価できなかった観点の点数を、保存と表示の前に取り除いています。推測で埋めた点数は、利用者の判断を誤らせるためです。" },
] as const

const costControls = [
  { kicker: "LATENCY", title: "段階ごとの時間の上限", body: "AIの応答待ち、結果の確定、確定後の処理に時間の予算を設け、段階に応じて処理の中断や後続処理の見送りを行う仕組みを実装しています。社内の運用上の上限であり、利用者への応答時間の保証ではありません。" },
  { kicker: "USAGE", title: "呼び出しごとの使用量と処理時間", body: "AIを呼び出すたびに、使用量と処理時間を記録しています。AIサービスから返るエラーは、利用者の情報を残さない形で扱います。請求額との照合は、別の手順で確認します。" },
  { kicker: "INPUT", title: "解析に送る量の調整", body: "対応する競技と設定の条件を満たす場合に、解析に送る動画の区間を絞る仕組みと、その使用量を測る仕組みを入れています。削減の効果は、同じ条件で比べた結果が出るまで公表しません。" },
] as const

const operations = [
  { kicker: "ACCOUNT & BILLING", title: "会員認証と購入の照合", body: "Firebaseの認証とRevenueCatを使い、購入とログイン中の会員が一致しているかを確かめる処理を実装しています。購入の復元と、復元に失敗したときの復旧の流れも実装しています。" },
  { kicker: "PLAN", title: "無料枠と有料プラン", body: "無料枠から使い始め、有料プランで機能を広げる構成です。プランの内容と利用回数は、アプリ内の最新の案内で示しています。" },
  { kicker: "MEASURE", title: "利用計測と比較実験", body: "解析の完了・失敗、フィードバックの評価、購入をイベントとして計測しています。課金画面の文言を比べる実験の割り当ても実装しています。これらは仕組みの説明であり、改善効果を示すものではありません。" },
] as const

const reusable = [
  "入力の検査と動画の正規化、撮り直しの案内",
  "評価できない項目の扱いと、出力の型の検査",
  "処理段階ごとの時間の上限と、使用量の記録",
  "評価データの版・来歴の記録と、変更前後の比べ方",
  "利用枠・課金と、解析の状態を結び付ける設計",
] as const

const newPerProject = [
  "貴社の認証・権限・テナントとの接続",
  "複数人の本人識別や、精密な3次元の計測",
  "貴社の専門家が決める評価の基準と正解データ",
  "法人向けの請求、利用量の確定のタイミング",
  "顧客データの保管・削除・監査の運用",
] as const

const jsonLd = { "@context": "https://schema.org", "@graph": [
  { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Cyber Knock", item: site.url }, { "@type": "ListItem", position: 2, name: "開発・運用事例", item: `${site.url}/cases/ai-sports-trainer` } ] },
  { "@type": "SoftwareApplication", name: "AIスポーツトレーナー", description: "スポーツ動画を分析し、競技別のフィードバックや練習の振り返りを支援するアプリ。", applicationCategory: "SportsApplication", operatingSystem: "iOS, Android", url: site.appUrl, author: { "@type": "Organization", name: site.name, url: site.url } },
] }

type Card = { kicker: string; title: string; body: string }
function CardGrid({ items }: { items: readonly Card[] }) {
  return <div className="three-grid">{items.map((item) => <article className="info-card" key={item.title}><p className="mono">{item.kicker}</p><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
}

export function CaseStudyContent() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} /><main id="main-content">
    <section className="page-hero case-page-hero"><div className="wrap"><div className="case-hero-grid"><div><p className="eyebrow">自社プロダクト / 開発・運用事例</p><h1 className="page-title">AIを、次の練習につながる<span className="accent-text">体験へ。</span></h1><p className="lead">AIスポーツトレーナーは、スポーツ動画の分析を、利用者が理解して練習に生かせるフィードバックへつなぐiOS・Androidアプリです。</p><p className="body-copy" style={{marginTop:16}}>動画の受付から姿勢推定、マルチモーダルAIによる解析、個別フィードバック、会員・課金・利用枠、品質評価と推論原価の管理、公開後の計測と改善まで。一つのAI機能を運用し続けるための設計を、自社で担当しています。</p><div className="hero-actions"><Link href="/ai-development/video-analysis?service=sports-ai#contact" className="button button-primary" data-track="cta_click" data-location="case" data-service="sports-ai"><span>この経験を活かした<span className="keep-phrase">開発を相談する</span></span> <ArrowUpRight size={20} aria-hidden="true" /></Link><Link href="/demos/ai-sports-trainer" className="text-link" data-track="demo_click" data-location="case">実画面デモを見る <ArrowRight size={18} aria-hidden="true" /></Link></div><div className="store-links"><a href={site.appStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case" data-store="app_store">App Store <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a><a href={site.googlePlay} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case" data-store="google_play">Google Play <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a><a href={site.appUrl} target="_blank" rel="noopener noreferrer">プロダクトサイト <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a></div></div><ProductVisual /></div><dl className="case-summary"><div><dt>プロジェクト</dt><dd>自社企画・自社開発・自社運用</dd></div><div><dt>提供先</dt><dd>競技者・保護者・指導者 / iOS・Android</dd></div><div><dt>担当範囲</dt><dd>企画・UX・アプリ・クラウド・AI・課金・評価・運用</dd></div></dl></div></section>

    <ChapterNav note="EXPLORE / PRODUCT STORY" location="case" chapters={[
      { href: "#screens-title", label: "実画面" },
      { href: "#architecture", label: "処理設計" },
      { href: "#quality-evaluation", label: "品質評価" },
      { href: "#operations", label: "課金・計測" },
      { href: "#reuse", label: "法人開発への活用" },
      { href: "/ai-development/video-analysis#contact", label: "相談窓口", service: "sports-ai" },
    ]} />

    <section className="section"><div className="wrap editorial-grid"><p className="section-label"><span className="mono">01 /</span> 解決したかった課題</p><div><h2 className="section-title">動画を見返した、その先に。次に取り組むことが分かる。</h2><div className="approach-body"><p>練習を撮影しても、自分の動きのどこに注目すればよいか、次に何を変えればよいかは分かりにくい。映像から得られる情報を、競技者や保護者、指導者に伝わる形にすることを目指しました。</p><p>必要なのは、分析結果を並べるだけの画面ではありません。動画、評価、改善ポイント、練習メニュー、振り返りをつなぎ、次の行動を考えやすくする体験を設計しています。</p></div></div></div></section>

    <section className="section" style={{background:"var(--white)"}} aria-labelledby="screens-title"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">02 /</span> プロダクトの体験</p><h2 id="screens-title" className="section-title">動きを見る。理解して、練習につなぐ。</h2></div><div className="screen-gallery">
      <figure><a className="screen-stage" href="/images/cases/01-analysis.jpg" target="_blank" rel="noopener noreferrer" aria-label="動画分析の実画面を拡大（新しいタブ）"><img src="/images/cases/01-analysis.jpg" width="333" height="720" loading="lazy" decoding="async" alt="投球動画に動作情報を重ねた実際の分析画面" /></a><figcaption><h3>01 動作を振り返る</h3><p>競技や分析内容に応じて、姿勢・動作の情報を動画と合わせて確認します。</p></figcaption></figure>
      <figure><a className="screen-stage" href="/images/product/pitching-feedback.webp" target="_blank" rel="noopener noreferrer" aria-label="フィードバックの実画面を拡大（新しいタブ）"><img src="/images/product/pitching-feedback.webp" width="640" height="1385" loading="lazy" decoding="async" alt="動画とAIによるフィードバックを表示する実アプリ画面" /></a><figcaption><h3>02 改善の意味を知る</h3><p>評価や改善ポイントを、利用者が理解できる言葉で届けるために出力とUIを設計します。</p></figcaption></figure>
      <figure><a className="screen-stage" href="/images/cases/03-training.png" target="_blank" rel="noopener noreferrer" aria-label="AIドリル提案の実画面を拡大（新しいタブ）"><img src="/images/cases/03-training.png" width="333" height="720" loading="lazy" decoding="async" alt="分析結果をもとにドリルの内容や選定理由を提案する実アプリ画面" /></a><figcaption><h3>03 次の練習につなぐ</h3><p>AIドリル提案を通じて、分析で見つけた課題を次の練習へつなぐ体験をつくります。</p></figcaption></figure>
    </div><p className="media-note">画面を選択すると拡大表示します。掲載画像は撮影時点の実アプリ画面です。画面・機能は更新される場合があります。画面内のスコアは分析例であり、分析精度を示す数値ではありません。</p></div></section>

    <section id="ownership" className="section"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">03 /</span> 担当範囲</p><h2 className="section-title phrase-title">ひとつのAI機能から、サービス全体まで。</h2></div><div className="three-grid"><article className="info-card"><p className="mono">PRODUCT</p><h3>企画・UX・事業設計</h3><p>対象ユーザー、機能の優先順位、画面設計、利用導線、サブスクリプションを自社で設計。</p></article><article className="info-card"><p className="mono">ENGINEERING</p><h3>アプリ・クラウド・AI</h3><p>React Native / TypeScriptによるアプリと、Firebase / Google Cloudを使うバックエンド、姿勢推定とマルチモーダルAIを組み合わせた動画分析の仕組みを構築。</p></article><article className="info-card"><p className="mono">OPERATIONS</p><h3>公開・検証・継続改善</h3><p>iOS・Android公開、利用データの確認、AI品質・処理時間・推論原価・利用導線の改善を担当。</p></article></div></div></section>

    <section id="architecture" className="section" style={{background:"var(--white)"}} aria-labelledby="architecture-title"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">04 /</span> 処理の設計</p><h2 id="architecture-title" className="section-title phrase-title">動画の受付から、結果が画面に届くまで。</h2></div><div className="architecture"><ol>{pipeline.map(([n,title,body]) => <li key={n}><span className="mono">{n}</span><strong>{title}</strong><p>{body}</p></li>)}</ol></div><p className="media-note">理解のために簡略化した構成です。主要16競技とカスタム競技に対応しており（2026年11月30日時点のプロダクトサイトの表記）、競技・撮影条件・アプリの版によって、利用する処理と分析できる内容は異なります。1台のカメラによる2次元の推定が中心で、精密な3次元の計測や複数人の本人識別は行っていません。</p></div></section>

    <section id="feedback" className="section" aria-labelledby="feedback-title"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">05 /</span> 個別フィードバック</p><h2 id="feedback-title" className="section-title phrase-title">点数より先に、根拠のある助言を。</h2></div><CardGrid items={feedbackDesign} /><p className="media-note">フィードバックは練習を振り返るためのヒントであり、指導者の判断や安全確認、医療上の判断に代わるものではありません。</p></div></section>

    <section id="quality" className="section" style={{ background: "var(--mint)" }} aria-labelledby="quality-evaluation">
      <div className="wrap">
        <div className="section-heading">
          <p className="section-label"><span className="mono">06 /</span> 動画分析の品質評価</p>
          <h2 id="quality-evaluation" className="section-title">AI分析を利用者に届けるための品質評価と公開判断</h2>
        </div>
        <div className="quality-list">
          <article className="quality-row">
            <h3>成功の数え方を、段階ごとに分ける</h3>
            <p>受け付けた解析は台帳で管理し、完了・失敗・未確定を区別して集計しています。台帳上の完了は、処理が終端まで進んだことを示す指標です。モデルの応答成功、出力の検査通過、保存、画面表示、内容の正しさ、利用者にとっての有用性は、それぞれ別に確認します。完了の割合を、認識精度や指導の正しさとして扱うことはしません。</p>
          </article>
          <article className="quality-row">
            <h3>APIの応答と、結果の到達を分けて確認する</h3>
            <p>自社アプリの運用では、複数のAIモデルが応答しても、必要な採点理由や根拠の検査を通らず、分析結果を提供できないケースがありました。APIの成功をそのまま分析の成功とせず、検査で止まった理由、保存・表示の可否、失敗時の処理を分けて追います。記録だけで映像認識の正誤まで確定できない場合は、追加確認が必要な項目として残します。</p>
          </article>
          <article className="quality-row">
            <h3>何を誤判定とし、何を保留するか</h3>
            <p>短距離走では、スタート方法の違いだけで姿勢が変わります。開発時の比較検証では、開始姿勢の違いを技術の改善と誤って評価していないか、フレーム画像と照合しました。評価データでは、映像から否定できる動作、画角などで判別できない動作、まだ人が確認していない項目を分けています。全ての接地時点の独立計測や専門家による校正までは実施していません。</p>
          </article>
          <article className="quality-row">
            <h3>再試行を外して修正候補を検証</h3>
            <p>開発時に使用許可を確認した素材を使い、モデルや生成指示、出力条件を変える探索試験を6回実施しました。自動再試行は0回。6回ともAPIは正常応答し、構造検査を通過したのは3回でした。これは同一条件を6回繰り返した試験ではなく、本番の成功率や認識精度を示す数字ではありません。点数があっても採点理由が欠けるなど、検査条件を満たさない応答は不採用としました。</p>
          </article>
          <article className="quality-row">
            <h3>画面に届くかと、指導に使えるか</h3>
            <p>受理した3応答を保存形式とアプリの版を変えて読み込み、通信を模擬した画面テスト24件で原文の表示範囲を照合しました。同じ素材でも、何を優先課題とするかに揺れが残ることを確認しました。構造検査と画面表示の成功だけで映像に即した指導の品質を保証せず、採点理由の欠落と判断の揺れが解消するまで、当時の修正候補の本番公開を保留しました。</p>
          </article>
          <article className="quality-row">
            <h3>利用できる分析1件当たりの推論原価</h3>
            <p>6試行の推論費は、記録した使用量と試験時の単価による推計で合計約0.69米ドルでした（請求確定額ではありません）。運用で比較したい単価は、対象の依頼に使った推論費の総額（失敗・再試行を含む）を、画面に届き、用途に合うと確認した分析件数で割った値です。この試験では、3件の構造検査合格を起点に表示と内容を評価しました。本番で利用できる分析1件当たりの実測原価は未算定です。</p>
          </article>
          <article className="quality-row">
            <h3>モデル変更後に同じ条件で確かめる</h3>
            <p>比較用の評価ツールでは、動画の識別値、モデル、プロンプトの版、フレームの抽出設定、評価基準を記録します。同じ撮影から切り出した動画が、調整用と最終確認用の両方に入ると検査で検出します。合成データでは入力の取り違えや欠測の扱いを試し、実映像の誤認は該当区間の映像と回答を人が照合して判定します。</p>
          </article>
        </div>
        <div className="evidence-links">
          <Link href="/ai-development/ai-quality-evaluation" className="text-link">AIの品質評価・公開判断の考え方を読む <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link href="/ai-development/video-analysis#evaluation" className="text-link">動画解析AIの開発で行う評価 <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link href="/security" className="text-link">AIの限界とデータの取り扱い <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section id="cost" className="section" aria-labelledby="cost-title"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">07 /</span> 処理時間と推論原価</p><h2 id="cost-title" className="section-title phrase-title">待てる時間と、続けられる原価を決める。</h2></div><CardGrid items={costControls} /></div></section>

    <section id="operations" className="section" style={{background:"var(--white)"}} aria-labelledby="operations-title"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">08 /</span> 会員・課金・計測</p><h2 id="operations-title" className="section-title phrase-title">AIの結果を、プランと利用データにつなぐ。</h2></div><CardGrid items={operations} /></div></section>

    <section id="reuse" className="section" aria-labelledby="reuse-title"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">09 /</span> 法人向け開発への活用</p><h2 id="reuse-title" className="section-title phrase-title">生かせる経験と、案件ごとに設計すること。</h2></div><div className="three-grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,320px),1fr))"}}><article className="info-card"><p className="mono">REUSE</p><h3>設計と検証の経験を生かせること</h3><ul>{reusable.map((item) => <li key={item}>{item}</li>)}</ul></article><article className="info-card"><p className="mono">NEW DESIGN</p><h3>案件ごとに新しく設計すること</h3><ul>{newPerProject.map((item) => <li key={item}>{item}</li>)}</ul></article></div><p className="media-note">自社アプリの利用者データや動画を、他の案件に使うことはありません。コードを転用する場合は、権利と依存ライセンスを確認した汎用的な部分に限ります。現在、外部向けの公開APIやSDKは提供していません。</p></div></section>

    <section className="section"><div className="wrap editorial-grid"><p className="section-label"><span className="mono">10 /</span> 確認できる成果と次の改善</p><div><h2 className="section-title">公開して終わりにしない。使われ方から、学び続ける。</h2><div className="body-copy" style={{marginTop:25}}><p>iOS・Androidの公開アプリとして、動画分析からフィードバック、練習支援までを提供しています。企画から継続運用まで、ひとつのプロダクトを自社で担っていることが、この事例の実績です。</p><p>ユーザー評価や利用状況をもとに、分析結果の説明、分析不能時の対応、画面の導線、待ち時間とコストを見直しています。モデルや機能の変更時にも、評価と改善を継続します。</p><p>この事例は自社プロダクトのものであり、法人顧客への導入実績ではありません。個別の開発相談では、ここでの設計・運用経験を、対象の課題や条件に合わせてご説明します。</p></div><div className="evidence-links"><a href={site.appStore} target="_blank" rel="noopener noreferrer" className="text-link">App Storeで確認 <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a><a href={site.googlePlay} target="_blank" rel="noopener noreferrer" className="text-link">Google Playで確認 <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a></div></div></div></section>

    <section className="section" style={{paddingTop:0}} aria-labelledby="case-design-guides">
      <div className="wrap editorial-grid">
        <p className="section-label">開発を検討している方へ</p>
        <div>
          <h2 id="case-design-guides" className="section-title">自社の開発条件に置き換える。</h2>
          <p className="body-copy" style={{marginTop:20}}>事例で紹介した設計を、既存サービスへの接続、利用枠、評価と検収の判断に分けて解説しています。</p>
          <ul className="evidence-links" style={{marginTop:20, listStyle:"none", padding:0}}>
            <li><Link href="/insights/existing-app-ai-integration" className="text-link" data-track="insight_click" data-location="case" data-guide="existing-app-ai-integration">既存アプリとの接続・責任分担 <ArrowRight size={16} aria-hidden="true" /></Link></li>
            <li><Link href="/insights/ai-app-subscription-design" className="text-link" data-track="insight_click" data-location="case" data-guide="ai-app-subscription-design">失敗時の利用枠・課金・推論原価 <ArrowRight size={16} aria-hidden="true" /></Link></li>
            <li><Link href="/insights/image-ai-evaluation-data" className="text-link" data-track="insight_click" data-location="case" data-guide="image-ai-evaluation-data">評価データと検収条件 <ArrowRight size={16} aria-hidden="true" /></Link></li>
          </ul>
        </div>
      </div>
    </section>

    <section className="section" style={{paddingTop:0}}><div className="wrap"><div className="cta-panel"><p className="eyebrow">この経験を、あなたのサービスへ。</p><h2 style={{marginTop:18}}>既存のアプリに、運用できる画像・動画AIを。</h2><p>動画解析・姿勢推定・AIフィードバックの組み込み、会員・課金・利用枠との接続、品質と原価の設計まで。いまのサービスと、追加したい機能からご相談いただけます。</p><Link href="/ai-development/video-analysis?service=sports-ai#contact" className="button button-primary" data-track="cta_click" data-location="case" data-service="sports-ai">動画解析AIの組み込みを相談する（無料） <ArrowUpRight size={20} aria-hidden="true" /></Link><div style={{marginTop:14}}><Link href="/ai-development/ai-app-development?service=ai-improvement#contact" className="text-link" data-track="cta_click" data-location="case" data-service="ai-improvement">既存サービスへのAI機能追加を相談する <ArrowRight size={18} aria-hidden="true" /></Link></div><div style={{marginTop:14}}><Link href="/demos/ai-sports-trainer" className="text-link" data-track="demo_click" data-location="case">実画面デモで開発の流れを見る <ArrowUpRight size={18} aria-hidden="true" /></Link></div><div style={{marginTop:14}}><Link href="/ai-development" className="text-link" data-track="cta_click" data-location="case">AI・新サービス開発の全体像を見る <ArrowRight size={18} aria-hidden="true" /></Link></div><div style={{marginTop:14}}><Link href="/ai-development?service=advisory#contact" className="text-link" data-track="cta_click" data-location="case" data-service="advisory">用途が決まっていない段階で相談する <ArrowRight size={18} aria-hidden="true" /></Link></div><div style={{marginTop:14}}><Link href="/sports-dx" className="text-link">自治体・競技団体の実証支援 <ArrowRight size={18} aria-hidden="true" /></Link></div></div></div></section>
  </main></>
}
