import Link from "next/link"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import { ProductVisual } from "@/components/product-visual"
import { ChapterNav } from "@/components/chapter-nav"
import { site } from "@/lib/site"

const jsonLd = { "@context": "https://schema.org", "@graph": [
  { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Cyber Knock", item: site.url }, { "@type": "ListItem", position: 2, name: "開発・運用事例", item: `${site.url}/cases/ai-sports-trainer` } ] },
  { "@type": "SoftwareApplication", name: "AIスポーツトレーナー", description: "スポーツ動画を分析し、競技別のフィードバックや練習の振り返りを支援するアプリ。", applicationCategory: "SportsApplication", operatingSystem: "iOS, Android", url: site.appUrl, author: { "@type": "Organization", name: site.name, url: site.url } },
] }
export function CaseStudyContent() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} /><main id="main-content">
    <section className="page-hero case-page-hero"><div className="wrap"><div className="case-hero-grid"><div><p className="eyebrow">自社プロダクト / 開発・運用事例</p><h1 className="page-title">AIを、次の練習につながる<span className="accent-text">体験へ。</span></h1><p className="lead">AIスポーツトレーナーは、スポーツ動画の分析を、利用者が理解して練習に生かせるフィードバックへつなぐiOS・Androidアプリです。</p><p className="body-copy" style={{marginTop:16}}>企画、開発、公開。その先の品質・課金・利用導線の改善まで、自社で取り組んでいます。</p><div className="hero-actions"><Link href="/ai-development#contact" className="button button-primary" data-track="cta_click" data-location="case" data-service="sports-ai"><span>この経験を活かした<span className="keep-phrase">開発を相談する</span></span> <ArrowUpRight size={20} aria-hidden="true" /></Link><Link href="/demos/ai-sports-trainer" className="text-link" data-track="demo_click" data-location="case">実画面デモを見る <ArrowRight size={18} aria-hidden="true" /></Link></div><div className="store-links"><a href={site.appStore} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case" data-store="app_store">App Store <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a><a href={site.googlePlay} target="_blank" rel="noopener noreferrer" data-track="store_click" data-location="case" data-store="google_play">Google Play <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a><a href={site.appUrl} target="_blank" rel="noopener noreferrer">プロダクトサイト <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a></div></div><ProductVisual /></div><dl className="case-summary"><div><dt>プロジェクト</dt><dd>自社企画・自社開発・自社運用</dd></div><div><dt>提供先</dt><dd>競技者・保護者・指導者 / iOS・Android</dd></div><div><dt>担当範囲</dt><dd>企画・UX・アプリ・クラウド・AI・課金・運用</dd></div></dl></div></section>

    <ChapterNav note="EXPLORE / PRODUCT STORY" location="case" chapters={[
      { href: "#screens-title", label: "実画面" },
      { href: "#ownership", label: "担当範囲" },
      { href: "#quality-evaluation", label: "品質評価と公開判断" },
      { href: "/ai-development#contact", label: "相談窓口", service: "sports-ai" },
    ]} />

    <section className="section"><div className="wrap editorial-grid"><p className="section-label"><span className="mono">01 /</span> 解決したかった課題</p><div><h2 className="section-title">動画を見返した、その先に。次に取り組むことが分かる。</h2><div className="approach-body"><p>練習を撮影しても、自分の動きのどこに注目すればよいか、次に何を変えればよいかは分かりにくい。映像から得られる情報を、競技者や保護者、指導者に伝わる形にすることを目指しました。</p><p>必要なのは、分析結果を並べるだけの画面ではありません。動画、評価、改善ポイント、練習メニュー、振り返りをつなぎ、次の行動を考えやすくする体験を設計しています。</p></div></div></div></section>

    <section className="section" style={{background:"var(--white)"}} aria-labelledby="screens-title"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">02 /</span> プロダクトの体験</p><h2 id="screens-title" className="section-title">動きを見る。理解して、練習につなぐ。</h2></div><div className="screen-gallery">
      <figure><a className="screen-stage" href="/images/cases/01-analysis.jpg" target="_blank" rel="noopener noreferrer" aria-label="動画分析の実画面を拡大（新しいタブ）"><img src="/images/cases/01-analysis.jpg" width="333" height="720" loading="lazy" decoding="async" alt="投球動画に動作情報を重ねた実際の分析画面" /></a><figcaption><h3>01 動作を振り返る</h3><p>競技や分析内容に応じて、姿勢・動作の情報を動画と合わせて確認します。</p></figcaption></figure>
      <figure><a className="screen-stage" href="/images/product/pitching-feedback.webp" target="_blank" rel="noopener noreferrer" aria-label="フィードバックの実画面を拡大（新しいタブ）"><img src="/images/product/pitching-feedback.webp" width="640" height="1385" loading="lazy" decoding="async" alt="動画とAIによるフィードバックを表示する実アプリ画面" /></a><figcaption><h3>02 改善の意味を知る</h3><p>評価や改善ポイントを、利用者が理解できる言葉で届けるために出力とUIを設計します。</p></figcaption></figure>
      <figure><a className="screen-stage" href="/images/cases/03-training.png" target="_blank" rel="noopener noreferrer" aria-label="AIドリル提案の実画面を拡大（新しいタブ）"><img src="/images/cases/03-training.png" width="333" height="720" loading="lazy" decoding="async" alt="分析結果をもとにドリルの内容や選定理由を提案する実アプリ画面" /></a><figcaption><h3>03 次の練習につなぐ</h3><p>AIドリル提案を通じて、分析で見つけた課題を次の練習へつなぐ体験をつくります。</p></figcaption></figure>
    </div><p className="media-note">画面を選択すると拡大表示します。掲載画像は撮影時点の実アプリ画面です。画面・機能は更新される場合があります。画面内のスコアは分析例であり、分析精度を示す数値ではありません。</p></div></section>

    <section id="ownership" className="section"><div className="wrap"><div className="section-heading"><p className="section-label"><span className="mono">03 /</span> 担当範囲と構成</p><h2 className="section-title">ひとつの機能から、サービス全体まで。</h2></div><div className="three-grid"><article className="info-card"><p className="mono">PRODUCT</p><h3>企画・UX・事業設計</h3><p>対象ユーザー、機能の優先順位、画面設計、利用導線、サブスクリプションを自社で設計。</p></article><article className="info-card"><p className="mono">ENGINEERING</p><h3>アプリ・クラウド・AI</h3><p>React Native / TypeScriptによるアプリと、Firebase / Google Cloudを使うバックエンド、AI動画分析基盤を構築。</p></article><article className="info-card"><p className="mono">OPERATIONS</p><h3>公開・検証・継続改善</h3><p>iOS・Android公開、利用データの確認、AI品質・処理時間・推論コスト・利用導線の改善を担当。</p></article></div><div className="architecture" style={{marginTop:32}}><p className="section-label" style={{marginBottom:25}}>動画からフィードバックまでの概略</p><ol>{[
      ["01", "動画の入力", "撮影・アップロード。撮影条件や入力形式を確認。"],
      ["02", "映像・動作の分析", "競技や内容に応じて姿勢・関節角度・動作情報、AIを活用。"],
      ["03", "出力の検証", "結果の構造化・検証・正規化と、分析できない場合の処理。"],
      ["04", "利用者へ届ける", "動画・評価・フィードバックを、練習や振り返りにつなぐ。"],
    ].map(([n,title,body]) => <li key={n}><span className="mono">{n}</span><strong>{title}</strong><p>{body}</p></li>)}</ol></div><p className="media-note">理解のために簡略化した構成です。競技・分析内容により利用する処理や情報は異なります。</p></div></section>

    <section id="quality" className="section" style={{ background: "var(--mint)" }} aria-labelledby="quality-evaluation">
      <div className="wrap">
        <div className="section-heading">
          <p className="section-label"><span className="mono">04 /</span> 動画分析の品質評価</p>
          <h2 id="quality-evaluation" className="section-title">AI分析を利用者に届けるための品質評価と公開判断</h2>
        </div>
        <div className="quality-list">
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
          <Link href="/ai-development#standard-offers" className="text-link">自社素材で検証する範囲と進め方 <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link href="/security" className="text-link">AIの限界とデータの取り扱い <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section className="section"><div className="wrap editorial-grid"><p className="section-label"><span className="mono">05 /</span> 確認できる成果と次の改善</p><div><h2 className="section-title">公開して終わりにしない。使われ方から、学び続ける。</h2><div className="body-copy" style={{marginTop:25}}><p>iOS・Androidの公開アプリとして、動画分析からフィードバック、練習支援までを提供しています。企画から継続運用まで、ひとつのプロダクトを自社で担っていることが、この事例の実績です。</p><p>ユーザー評価や利用状況をもとに、分析結果の説明、分析不能時の対応、画面の導線、待ち時間とコストを見直しています。モデルや機能の変更時にも、評価と改善を継続します。</p><p>公開アプリで実際の体験を確認いただけます。個別の開発相談では、この事例での設計・運用経験を、対象の課題や条件に合わせてご説明します。</p></div><div className="evidence-links"><a href={site.appStore} target="_blank" rel="noopener noreferrer" className="text-link">App Storeで確認 <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a><a href={site.googlePlay} target="_blank" rel="noopener noreferrer" className="text-link">Google Playで確認 <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">（新しいタブ）</span></a></div></div></div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap"><div className="cta-panel"><p className="eyebrow">この経験を、あなたの事業へ。</p><h2 style={{marginTop:18}}>AIを組み込むところから、使い続けられるサービスまで。</h2><p>動画・画像解析AI、既存サービスへの生成AI組み込み、新規Web・モバイル開発。いまの課題と、目指す体験からご相談いただけます。</p><Link href="/ai-development#contact" className="button button-primary" data-track="cta_click" data-location="case" data-service="sports-ai">開発について相談する（無料） <ArrowUpRight size={20} aria-hidden="true" /></Link><div style={{marginTop:14}}><Link href="/demos/ai-sports-trainer" className="text-link" data-track="demo_click" data-location="case">実画面デモで開発の流れを見る <ArrowUpRight size={18} aria-hidden="true" /></Link></div><div style={{marginTop:14}}><Link href="/ai-development/video-analysis" className="text-link" data-track="cta_click" data-location="case" data-service="sports-ai">動画解析AIの開発について見る <ArrowRight size={18} aria-hidden="true" /></Link></div><div style={{marginTop:14}}><Link href="/ai-development/ai-app-development" className="text-link" data-track="cta_click" data-location="case" data-service="product">AIアプリ開発について見る <ArrowRight size={18} aria-hidden="true" /></Link></div><div style={{marginTop:14}}><Link href="/ai-development" className="text-link" data-track="cta_click" data-location="case">法人向けAI・プロダクト開発LPを見る <ArrowRight size={18} aria-hidden="true" /></Link></div><div style={{marginTop:14}}><Link href="/sports-dx" className="text-link">自治体・競技団体の実証支援 <ArrowRight size={18} aria-hidden="true" /></Link></div></div></div></section>
  </main></>
}
