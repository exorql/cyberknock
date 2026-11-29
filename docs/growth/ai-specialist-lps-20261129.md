# AI・新サービス開発の専門ページと商用記事（2026-11-29）

対象：`/ai-development` 配下の専門ページ4件、親ハブの再構成、商用記事6件、既存記事・事例・業務システムLPとの接続、問い合わせ分類と計測。

| 項目 | 値 |
|---|---|
| 実装基準 | `main` ff9cfad5ae2ce2be4b4cc1c4baa56943b0f48876（2026-11-29 12:46 JST、PR #35 のマージ） |
| 作業ブランチ | `feat/ai-development-specialized-lps-20261129` |
| 入力資料 | `cyberknock_seo_handoff_20261129.zip`（LP仕様JSON/DOCX、制作計画CSV、商用SEO調査、出典台帳） |
| 公開・マージ | 未実施。独立レビュー後に判断する |

## 1. 依頼者の追加方針と、仕様からの調整点

| 方針 | 反映した内容 |
|---|---|
| 週単位の計画に縛られず、品質基準を満たしたページから完成させる | 制作計画の「第◯週」は使わず、P0–P1を1つの差分で完成させた |
| AIアプリ・動画解析を先行し、画像認識・MVPへ続け、商用記事も並行 | 4LPと商用記事6本（A01–A06）を同じ差分で完成。準備中リンクや空ページはない |
| 高単価の本格開発の獲得が主目的。60万円の技術検証を中心にしない | 親ハブの冒頭にあった「AI技術検証の標準料金」節を廃止し、4分野の入口を配置。料金は「本開発→MVP→継続開発→PoC→小規模検証」の順。60万円は料金節の中の任意の事前確認として表示。title/descriptionから60万円を外した |
| 画像・動画解析の分類と表現をスポーツに限定しない | 相談テーマ `sports-ai` の表示名を「動画・画像解析／スポーツAI」から「画像・動画解析AI」へ（フォームとAPIの両方）。値は互換のため維持。ホームの専門開発カード、動画費用記事のFAQ、ハブの応用例も非スポーツ表現へ |
| デザインの完成度、技術力、非IT企業への分かりやすさ、不自然な改行の回避 | 専門ページは技術名より「入力→AI→人の確認→結果」で説明。見出し・本文・リンクに `word-break: auto-phrase` と `text-wrap: balance/pretty` を専用CSS内で適用。記事H1の「｜」以降を別行に表示 |

仕様書のH1・title・URL・page/source・defaultService・料金・FAQはそのまま採用。仕様のCTA文言は、依頼プロンプト側の「〜の用途と開発範囲を相談する」系を優先した。

## 2. 変更ファイルと役割

| ファイル | 役割 |
|---|---|
| `lib/ai-development-pricing.ts`（新規） | 公開参考費用の唯一の定義。60万円判定、5段階の参考費用、MVP標準範囲、無料相談範囲、価格注記 |
| `lib/ai-development-pages.ts`（新規） | 4ページのURL・source・defaultService・title・description・H1、metadata、WebPage/Service/BreadcrumbList |
| `components/development/specialist-lp.tsx`（新規） | 共通のヒーロー（唯一のH1）、節、料金、手順、FAQ、関連リンク、相談フォーム。ヘッダー・フッターの相談先を各ページの `#contact` に固定 |
| `app/ai-development/specialist.module.css`（新規） | 専門ページ専用CSS。`.root` 配下に限定し、既存ページへ影響しない |
| `app/ai-development/{ai-app-development,video-analysis,image-recognition,mvp-development}/page.tsx`（新規） | L01–L04 |
| `app/ai-development/page.tsx`, `development.module.css` | H01：H1・title・説明を本開発中心に変更。4分野の入口、料金を共通定義から表示、60万円は料金節の任意項目へ |
| `lib/b2b-development-insights.ts`（新規） | A01–A06。一次資料URL・取得日、金額の扱いの注記 |
| `lib/b2b-insights.ts`, `lib/b2b-video-analysis-procurement.ts` | 記事型に `relatedSlugs`/`sources`/`basisNote` を追加。E01–E04を専門ページへ接続。動画費用記事を本開発の構成→事前検証の順に再構成 |
| `app/insights/[slug]/page.tsx`, `insights.module.css`, `app/insights/page.tsx` | 参照資料欄、関連記事の絞り込み、記事H1の副題を別行に、一覧の番号を2桁に修正 |
| `components/insights-entrypoints.tsx` | ハブ下部の記事導線を、会社選び・費用系の6本に絞った |
| `lib/analytics.ts` | page/source/guide/safePagePaths/pageCategoryに4ページと6記事、location `pricing` を追加（既存値は削除していない） |
| `lib/b2b-inquiry.ts` | 6記事の相談文脈、`legacySources`（動画2記事のみ `ai_development`）、`ConsultationService` に `product`、専門ページ別の入力ヒント |
| `functions/contact.js` | `SOURCES`/`SOURCE_LABELS`/`GUIDE_LABELS`/`GUIDE_SOURCES` をクライアントと同期。`GUIDE_SOURCES` は許可sourceの配列 |
| `components/contact-form.tsx` | `sports-ai` の表示名のみ変更 |
| `components/business-service-page.tsx`, `lib/business-services.ts`, `app/art-direction.css` | H02：業務システムに「現場写真・点検報告」の活用例（公開範囲・価格は不変）と専門ページへの文脈リンク |
| `app/cases/ai-sports-trainer/content.tsx` | C01：動画解析・AIアプリのページと評価節へのリンク |
| `lib/site.ts`, `app/page.tsx` | ホーム専門開発カードを非スポーツ表現にし、各専門ページへリンク |
| `app/sitemap.ts` | 10URLを追加。lastmodは実際の変更日 2026-11-29 |
| `tests/*` | 既存テストの期待値更新（記事数14、料金の共通定義、ハブH1）と、新規 `tests/ai-development-specialist.test.mjs` |
| `README.md` | 新しい分類・ファイルと、source/guideが獲得元ではないことを追記 |

自社アプリ本体、他リポジトリ、Growth Web専用API、広告設定、GA4管理設定、DNS・本番環境変数は変更していない。

## 3. 追加URLと担当キーワード

| URL | 主語 | 補助・担当意図 | page / source / 既定service |
|---|---|---|---|
| `/ai-development` | AI受託開発・AIシステム開発 | AI開発会社、総合入口 | `ai_development` / `ai_development` / – |
| `/ai-development/ai-app-development` | AIアプリ開発 | 開発会社、受託、外注、既存アプリへのAI組み込み | `ai_app_development` / 同 / `product` |
| `/ai-development/video-analysis` | 動画解析AI開発 | 映像解析、姿勢推定・骨格推定（`#motion`）、動作解析 | `ai_video_analysis` / 同 / `sports-ai` |
| `/ai-development/image-recognition` | 画像認識AI開発 | 画像解析AI、画像認識アプリ（認識と解析を1ページに集約） | `ai_image_recognition` / 同 / `sports-ai` |
| `/ai-development/mvp-development` | MVP開発 | MVP開発会社、新規サービス開発（AIなしも対象） | `mvp_development` / 同 / `product` |
| `/insights/ai-app-development-cost` | AIアプリ開発 費用 | 見積もりの内訳 | `insight_ai_app_cost` → AIアプリLP |
| `/insights/image-recognition-ai-development-cost` | 画像認識AI 開発費用 | 方式・データ・連携 | `insight_image_ai_cost` → 画像LP |
| `/insights/mvp-development-cost` | MVP開発 費用 | 試作品・PoCとの違い | `insight_mvp_cost` → MVP LP |
| `/insights/existing-app-ai-integration` | 既存アプリ AI組み込み | 分担・同意・段階公開 | `insight_ai_integration` → AIアプリLP（`ai-improvement`） |
| `/insights/ai-app-running-cost` | AIアプリ 運用費 | 1件あたりの原価、料金設計 | `insight_ai_running_cost` → AIアプリLP |
| `/insights/mvp-scope-validation` | MVP 検証 | 作る範囲と指標 | `insight_mvp_scope` → MVP LP |

各ページは自身へのcanonical、固有のtitle/description、1つのH1。子ページのcanonicalを親へ寄せていない。新規FAQPageマークアップは専門ページに追加していない（記事テンプレートの既存FAQ構造化データは従来どおり）。

## 4. 料金・実績の照合

| 項目 | 定義 | 表示箇所 | 基準（調査時のmain・本番） |
|---|---|---|---|
| 画像・動画AI実用性判定 60万円（税別） | `practicalityAssessment` | ハブ料金節、動画・画像LP、AIアプリ/MVP LPの補足、A02 | 一致。1用途・1入出力、最大2方式、最大30評価単位、動画15分または画像50枚、報告会60分 |
| 小規模技術検証 30万〜80万円／本格PoC 80万〜250万円 | `developmentStages` | ハブ、動画・画像LP、MVP LP | 一致 |
| 新規事業MVP 300万〜800万円・標準500万円 | `developmentStages`/`mvpPlan` | ハブ、AIアプリLP、MVP LP、A01/A03 | 一致。Web・中心機能1つ。両OSは別途 |
| 本開発・既存システム統合／継続開発 個別見積もり | `developmentStages` | 全ページ | 一致。旧提案の250万〜800万円・標準400万円は表示していない（テストで検査） |
| 業務系の価格 | `lib/business-services.ts`（不変） | 業務LP | 変更なし |
| 実績 | AIスポーツトレーナー、コレステAI（自社企画・開発・運用） | 各LPの実績節 | 顧客導入実績・架空ロゴ・利用者数・売上は掲載していない。コレステAIの3枚は「App Store掲載画像・分析例」と表記 |

独立の品質レビュー商品（月額20万円等）は再掲していない（`tests/retired-ai-review.test.mjs` の対象に新ファイルを追加）。

## 5. 計測イベントと分類

イベントは既存のものだけを使う（`page_view`、`cta_click`、`case_study_click`、`insight_click`、`demo_click`、`store_click`、`contact_form_start/submit/success/error/abandon`）。主要成果は従来どおり `contact_form_success`。`generate_lead` 等の追加はしていない。

- `source`：問い合わせを受けたページの固定分類。獲得元ではない
- `guide`：相談リンクを置いた記事の文脈。初回接触ではない。獲得元はGA4標準のセッション参照元で判定する
- 追加した許可値：page 10件、source 4件、guide 6件、location `pricing`
- 氏名・メール・会社名・相談本文・生URL・検索語・完全referrerは送らない（ブラウザQAとテストで確認）

## 6. 旧deep linkの互換

| リンク | 結果 |
|---|---|
| `/ai-development?service=sports-ai&guide=ai-video-analysis-development-request#contact`（公開済み） | ハブのフォームでガイド表示・`sports-ai` 選択。成功イベントは `source=ai_development, guide=ai-video-analysis-development-request` |
| `/ai-development/video-analysis?service=sports-ai&guide=ai-video-analysis-poc-cost#contact`（新しい主導線） | 動画LPでガイド表示。成功イベントは `source=ai_video_analysis` |
| 動画ガイドを画像LPなど他のページで指定 | ガイドを採用しない（フォーム表示・API分類とも） |
| 未知のguide、複数の同名パラメータ、未知のsource | 採用しない。sourceは `other` |

APIとクライアントの許可sourceが一致することを、記事ごとにテストで比較している。

## 7. 検証結果

### 自動テスト・ビルド

| 時点 | 結果 |
|---|---|
| 基準main（ff9cfad） | `npm run check`：125/125 pass、build成功 |
| 本差分 | `npm run check`：135/135 pass（新規10件を含む）、build成功（静的ページ +10） |

`tests/growth-web.test.mjs` の「deduplicates replays, and coalesces concurrent requests」は、負荷のある状態でまれに失敗する。同じテストを12回ずつ実行すると、本差分で3回、基準mainのworktreeで2回失敗した。15ミリ秒の待ち時間に依存する既存の不安定さで、本差分はGrowth Webのコード・テストに触れていない。

### 実ブラウザ（ローカル静的build、Chromium 153 headless）

- 幅320/375/390/768/1440pxで、4LP・ハブ・商用記事2本の全35画面を撮影。横方向のはみ出し0件、H1は各1件
- 見出し階層の飛び、alt欠落、寸法のない画像、名前のないリンク、ID重複、存在しないページ内リンクは15ページで0件。JSON-LDはすべて構文正常。自動再生の動画なし
- 代表スクリーンショット：`docs/growth/ai-specialist-lps-20261129/screens/`
- 問い合わせ（`scripts/serve-qa.mjs` のモック。外部通知なし、合成データのみ）

| 確認 | 結果 |
|---|---|
| 成功 | 成功見出しへfocus。`contact_form_success` は1回だけ |
| 入力不備 | 最初の不正項目（氏名）へfocus、件数の警告、`error_type=validation` |
| サーバー失敗 | 入力保持、エラー表示、`error_type=server` |
| 429 | 待機の案内、入力保持、`error_type=rate_limit` |
| 12秒超のタイムアウト | 案内、入力保持、`error_type=timeout` |
| 送信中の連打 | ボタン無効化、`contact_form_submit` は1回 |
| PIIを含むクエリ | 計測引数に氏名・メール・本文・クエリが含まれない |
| ヘッダー・ヒーローCTA | 各ページ自身の `#contact` と既定テーマへ移動 |

### Lighthouse（ラボ測定）

条件：ローカル静的build、`scripts/serve-qa.mjs --compress=gzip`（HTTP/1.1・gzip）、Lighthouse 12.8.2、Mobile、simulated throttling、`/contact` とGoogleタグを遮断。各ページ3回の中央値。CDN・HTTPSを含む本番条件ではなく、実ユーザーのCore Web Vitalsを示すものではない。

| ページ | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| 基準main の `/ai-development` | 95 | 100 | 100 | 100 | 2.45s | 0 | 182ms |
| 本差分の `/ai-development` | 94 | 100 | 100 | 100 | 2.45s | 0 | 235ms |
| `/ai-development/ai-app-development` | 96 | 100 | 100 | 100 | 2.65s | 0.003 | 120ms |
| `/ai-development/video-analysis` | 97 | 100 | 100 | 100 | 2.58s | 0.026 | 89ms |
| `/ai-development/image-recognition` | 93 | 100 | 100 | 100 | 2.80s | 0.025 | 224ms |
| `/ai-development/mvp-development` | 93 | 100 | 100 | 100 | 2.21s | 0 | 290ms |
| `/insights/ai-app-development-cost` | 99 | 100 | 100 | 100 | 2.03s | 0 | 82ms |

LCP要素はいずれもヒーローの説明文。測定の途中で、ヒーローの画面画像を遅延読み込みに変え、App Store掲載画像に幅400pxの派生（`*-400.webp`、内容は同一で縮小のみ）を追加した。AIアプリ・動画・画像の3ページはラボLCPが目標の2.5秒をわずかに上回る（2.58〜2.80秒）。記事の関連ガイド見出しの色をコントラスト基準に合わせた（既存の全記事に共通）。

## 8. 残る未取得データ・未検証事項

- 最新のキーワードプランナー、Search Console、GA4の基準値（P00）は取得していない。空欄を推測で埋めていない
- 実際の通知先（Slack）への到達、Cloudflare Pagesのプレビュー配信、本番GA4での受信は未確認
- 実機のiOS Safari・Android Chrome、スクリーンリーダーでの確認は未実施。`word-break: auto-phrase` はChrome系のみ対応で、Safari・Firefoxでは通常の折り返しになる
- リッチリザルトテストは未実施（Service単体の特別表示は要件にしていない）
- 仕様の検収条件「代表が対象用途、費用内外、顧客の準備物、納品物を確認してから公開可能」は、公開前のレビューで確認が必要
- 記事の外部資料は2026-11-29時点の内容。AIサービスの単価は記事に掲載していない
- 制作計画のP2（A07–A12、E05–E08、C02、H03）と、条件付きの姿勢推定独立LP・地域LPは今回の範囲外

## 独立レビュー後の修正（2026-11-29）

### 採用した変更
- 4専門LPのH1・ヒーロー説明文を短縮。主要な検索語は固有title、description、本文に維持。CTA「無料で開発相談する」・初回相談無料・全国オンライン対応に統一。提供条件・実績の出典と注意事項・料金は本文に保持。
- 600px以下の余白を調整。自然な日本語の折り返しに変更。ヒーロー画像は既存画像を使用し、最初から取得。トップのコレステAI画像にも400w/804wのsrcsetを設定（既存の同一素材）。
- Lighthouseのafter/preview検査に親LPと専門4LPを追加。各3回・中央値、既存のPerformance≥90、LCP≤2500ms、CLS≤0.1等は変更なし。旧before基準の5ページは維持。全報告のファイル名を試行ごとに正しく記録。対象追加に伴うCIのタイムアウト上限のみ35→55分。

### 独立検証
- npm run check：136/136テスト、型検査、37ページの静的ビルド成功。
- Chromeで新4LP×5幅（320/375/390/768/1440px）およびトップ375/1440pxの22条件合格。CTA、フォーム既定サービス、実績画像のdecode、H1、canonical、横はみ出しなしを確認。375pxで変更前の immutable Cloudflare preview と比較した実績画像/構成例の開始位置：AIアプリ733→507px、動画741→507px、画像719→481px、MVP756→540px。相談ボタンも144〜187px上に移動。代表3画面を目視。
- トップのモバイル画像リクエスト（Lighthouse）：コレステAI画像154,354→30,353バイト。同一素材の縮小版、別環境のHTTP応答で比較。
- 元PRのCI 46260188769：トップLCP中央値2.73秒で不合格。主な遅延は初回画像の描画待ち。専門LPは旧CIの検査対象外だった。
- 修正後の独立ローカルLighthouse 12.8.2（Windows/Chrome 158、gzip、Mobile、simulated、各1回の初回サンプルのみ）：トップ2.63秒、親2.56秒、AIアプリ2.83秒、動画2.79秒、画像2.57秒、MVP2.66秒。Performance95〜97、A11y/BP/SEO100、CLS0。全6ページLCP基準未達。3回測定の途中で原因検証に切り替えたため、中央値は未確定。元CI(Ubuntu)・Opus測定と同一条件ではない。
- 複製した静的出力上のcontent-visibility試験：トップ単回LCP2.48秒だが親LP Performance80、LCP2.57秒。採用せず。製品コード・公開用出力に未適用。
- 新規の計測実装、価格・商品範囲、記事、フォーム/API、個人データ処理、実績素材は変更なし。外部通知なし。新CIで全対象の品質を確認する必要がある。本番公開・マージはNO-GO継続。

## 速度再検証と通信量の削減

- 8a78cef のCI（run 46262026861）は10ページ中6ページ合格。LCP中央値はトップ2585.648ms、親2506.566ms、AIアプリ2502.288ms、画像2503.588msで未達。動画2425.468ms、MVP2198.590msは合格。基準2500msを変更しない。
- CSSインライン化はHTML gzip約82KB、トップのローカル単回Performance82/LCP2.81秒で不採用。CSSチャンク分割停止はトップのgzip CSS約28→19KBだがローカル単回でAIアプリLCP2.92秒/CLS0.037、動画2.92秒となり不採用。Next設定は元のまま。
- 初回表示時に他ページのRSCを取得していたヘッダー・パンくず・主要リンクはprefetch=false。実リンク、CTA、計測属性、フォーム初期値は維持。動画・画像LPの主画像の取得優先度を指定。
- 同じApp Store掲載画像の480px版3枚を追加。元804px版と400px版を保持。ギャラリーのsrcset/sizesを実際の表示幅に合わせる。480px版合計94392B、元画像合計319936B。412px/DPR1.75の実ブラウザで親LPと画像LPのギャラリーは全3枚480px版を選択。両ページで初回表示後のRSC先読み0件（ローカルChrome）。
- npm run check: 137/137テスト、型検査・37ページ静的ビルド成功。トップ・親LP・専門4LP×320/375/1440pxの18条件、ギャラリー2条件、実際のリンク遷移2件合格。外部通知なし。LCPの新CI中央値は未確定。新CIで全対象が合格するまで公開NO-GO。

## 2026-11-29: CI LCP運用基準の改定（承認済み）
- Googleの実ユーザーLCP p75の良好目標2.5秒は維持。模擬ラボ測定は2.5秒超を警告、3.0秒超を必須基準不合格とする。Performance 90、Accessibility/Best Practices/SEO 95、CLS 0.1、測定欠落・監査エラー・既存検査の失敗判定は維持。
- 同等条件のLinux CIのローカル静的出力に限り、run 46268420287の保存済み測定から500msかつ25%を超える悪化も不合格。新規ページには絶対上限を適用し、配信条件の違うbefore/previewやローカルWindowsは回帰比較しない。参考値は旧ゲートで未達だった事実も含め記録し、合格を遡及して主張しない。
- LCPが警告域のページも3回測定する。ページごとの中央値、警告、実測値、全試行、基準を保存。
- 今回は品質判定ポリシーのみ変更。前回runのページ・価格・記事・計測・アプリ実装は変更しない。

## 品質基準変更後の公開判断
- 前回run 46268420287の実測対象merge treeとf7248a2のtreeが完全一致することを確認。保存済み全10ページ・22ナビゲーションの生JSONを再読込し、スコア・指標・中央値を元summaryと照合した上で新基準を適用。10/10合格、5ページ改善警告、必須基準未達0。旧CIの不合格はLCPのみで、他ステップは成功。
- 追加変更はREADME、検証記録、監査・判定コード、参考測定JSON、テストのみ。サイト本体のコード・画像・価格・計測・依存ロックは変更なし。npm run check: 138/138テスト、型検査、37ページ静的ビルド成功。
- 新CIの実測完了前でも、上記の既存実測再判定と今回のローカル検証を公開判断に用いる。再判定は新規測定ではなく、旧CIの結果を改変しない。新CIが失敗した場合は理由を別途調べる。実ユーザーCore Web Vitalsは未測定。
