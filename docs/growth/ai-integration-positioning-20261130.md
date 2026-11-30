# 既存アプリ・SaaSへの画像・動画AI組み込みへの訴求更新（2026-11-30）

対象: `main` da56682cfd3242993a8eb6be3b2887ec4c428596 からの作業ブランチ `feat/ai-integration-specialist-assets-20261130`。
本番公開・mainマージ・営業連絡・広告出稿・自社アプリ側の変更は行っていない。

このリポジトリは公開リポジトリのため、社内の目標案件単価、営業候補企業名、自社アプリの内部監査の数値は記載しない。これらは非公開の戦略資料（01〜08）と、非公開の協業説明資料で扱う。

## 1. 変更の要約と判断

| 対象 | 変更 | 判断の理由 |
| --- | --- | --- |
| `/ai-development/ai-app-development` | 主対象を「既存アプリ・SaaSへのAI機能追加」に変更。対象顧客、既存の会員・課金・画面・API・DB・運用との接続、API/SDK・試作・機能組込の選び方、品質と原価、分担を追加。hero CTA と帯CTAの相談テーマを `ai-improvement` に | 高単価で継続性のある「既存サービスに1機能」を主訴求に。新規アプリの受注入口は維持（FAQ・料金・MVP導線） |
| `/ai-development/video-analysis` | 「骨格座標APIとサービス機能の違い」、AIコーチング・個別フィードバック、入力条件（視点・隠れ・複数人・2D/3D・尺・画質）、品質の段階別評価、処理時間と原価を追加。公開API/SDKは販売していない旨を明記 | 最も専門性を示せるLPとして、既製SDK・MediaPipeとの差を具体化 |
| `/ai-development/image-recognition` | 抽出・分類/不足確認・レポート下書きの3構成、点検写真・業務レポートを「法人導入実績なし・有償検証から」の用途として追加。評価データ記事へ接続 | 点検写真は需要検証領域。実績を装わない |
| `/cases/ai-sports-trainer` | 処理設計8段階、個別フィードバック設計、成功の数え方、処理時間・推論原価、会員認証・課金・計測、法人開発への活用（転用できること/新しく設計すること）を追加。主CTAを動画解析LPの相談へ | 自社プロダクトを顧客実績に言い換えず、商談で説明を短縮できる技術資産として整理 |
| `/ai-development`（ハブ） | 3分野の説明文と、業界SaaS・開発会社との分業の一文のみ | 全面リニューアルはしない |
| `/`（ホーム） | 3つ目のサービスカードの見出しと説明文のみ | 3サービス体系を維持 |
| 記事 改善3本 | `existing-app-ai-integration`（最小機能、既存認証・API、分担とコード調査範囲、導入後改善）、`ai-app-running-cost`（原価を動かす要因表、監視指標）、`ai-video-analysis-development-request`（品質の段階別の分母、会員・課金の項目） | 既存URLの意図を保ったまま発注判断の材料を補強 |
| 記事 新規3本 | `ai-app-subscription-design`、`image-ai-evaluation-data`、`ai-coaching-app-development` | 下記の重複判断を参照 |
| 計測・問い合わせ | 新3記事を `lib/b2b-inquiry.ts`・`functions/contact.js`（guide/source）・`lib/analytics.ts`（guide/page）・`app/sitemap.ts` に同期 | source はページ区分、guide は記事文脈のまま。獲得チャネルとは扱わない |

### 添付資料から変えた点

- **AIコーチング記事は独立記事にした。** 動画解析LPは「何を開発するか」、依頼ガイドは「発注前の確認項目」を担当している。AIコーチング記事は「フィードバックの中身（専門家基準、事実と解釈の分離、指導者確認、有用性の測り方、未成年・健康への配慮）」を担当し、撮影条件の一覧などは繰り返さずLPへリンクする。重複を避けるため、動画解析LPのAIコーチング節は要点5項目に留めた。
- **点検写真レポート記事（旧A09）は今回制作していない。** ご指示どおり優先度を下げ、画像LP内の「有償検証の用途」節に留めた。
- **AIアプリLPの既定相談テーマ（`defaultService`）は `product` のまま。** 既存テストと計測の連続性を保つため。hero CTA と帯CTA だけを `ai-improvement` にした（`SpecialistHero` に任意の `primaryService` を追加）。
- **協業資料はリポジトリに入れていない。** 公開リポジトリのため、非公開の Claude Docs として作成した（社内用付録つき）。

## 2. キーワードと担当URL

検索ボリュームは未測定（新規の Planner・Search Console・GA4 は未取得）。優先度は、商談の具体性・技術適合・既存ページの不足から決めた仮説。

| ID | 代表語 | 主URL | 補助URL | 今回 |
| --- | --- | --- | --- | --- |
| K01 | 既存アプリ AI機能 組み込み／既存SaaS AI機能 追加 開発 | /ai-development/ai-app-development | /insights/existing-app-ai-integration | LP・記事を改善 |
| K02 | 動画解析 AI 開発／動画解析 受託開発 | /ai-development/video-analysis | /insights/ai-video-analysis-development-request | LP・記事を改善 |
| K03 | 姿勢推定 AI 受託開発／動作解析 アプリ 開発 | /ai-development/video-analysis | /insights/ai-video-analysis-poc-cost | LP内（#api-vs-service, #motion） |
| K04 | 点検写真 AI 報告書／現場写真 画像認識 開発 | /ai-development/image-recognition | （旧A09は未制作） | LP内（#field-photos） |
| K05 | AIコーチング アプリ 開発／スポーツ AI システム 開発 | /insights/ai-coaching-app-development | /ai-development/video-analysis#coaching | 新規記事 |
| K06 | AI開発 協業 パートナー | /ai-development | 非公開の協業資料 | ハブに分業の一文 |
| K07 | AIアプリ 運用費／AI動画解析 原価 | /insights/ai-app-running-cost | /ai-development/ai-app-development | 記事を改善 |
| K08 | 画像認識 評価データ 準備／画像AI 精度検証 | /insights/image-ai-evaluation-data | /ai-development/image-recognition | 新規記事 |
| K09 | AIアプリ サブスク 開発／AI機能 課金 利用制限 | /insights/ai-app-subscription-design | /ai-development/ai-app-development | 新規記事 |
| K11 | マルチモーダルAI システム 開発 | /ai-development/ai-app-development | — | 独立LPは作らない |
| K15 | 動画解析 API／姿勢推定 SDK | /ai-development/video-analysis | — | API販売済と誤認させない説明 |

各新規記事の相談導線：subscription → AIアプリLP（`ai-improvement`）、evaluation-data → 画像LP（`sports-ai`）、coaching → 動画LP（`sports-ai`）。

## 3. 公開表現の根拠

| 公開表現 | 根拠 | 扱い |
| --- | --- | --- |
| 主要16競技とカスタム競技に対応 | ai-sportstrainer.com の表記（2026-11-30確認） | 日付つきで記載。旧資料の「50競技以上」は使わない |
| 無料枠から使い始め、有料プランで機能を広げる | 同上 | プランの回数は「アプリ内の案内」とし記載しない |
| ログイン中の会員の依頼のみ受付、動画の保存場所と所有者を確認 | 08_sources T01・T15（mealier-analysis 固定SHA） | 認証や監査の完了とは書かない |
| MediaPipe等で姿勢推定、複数人の場合は最も大きく映る人物を対象 | T02 | 複数人の本人識別・精密3D計測は「行っていない」と明記 |
| 評価できなかった観点の点数を保存・表示前に除外（一部の競技） | T04・T05 | 競技名は挙げない |
| 段階ごとの時間の上限と中断 | T08 | 利用者への応答時間の保証ではないと明記 |
| 呼び出しごとの使用量・処理時間の記録 | T09 | 請求額との照合は別手順と明記 |
| 解析区間を絞る仕組み | T07 | 削減効果は未公表と明記 |
| 購入と会員の一致確認、購入の復元と復旧 | T10 | — |
| 課金画面の文言を比べる実験の割り当て、イベント計測 | T11・T12 | 改善効果を示すものではないと明記 |
| コレステAIの利用枠の予約・確定 | T13 | サブスク記事で自社例として記載 |
| 受付・完了・失敗・未確定の台帳管理 | T23 | **完了率・処理時間の数値は掲載しない。** 完了を精度として扱わないと明記 |
| 探索試験6回・約0.69米ドル等 | 既存の公開事例（変更なし） | 既存の表現を維持 |
| MediaPipe Pose Landmarker は33点と可視性を出力 | Google AI Edge 公式（2026-11-30確認） | LP・記事で引用 |
| App Review 3.1.1／3.1.2／5.1.2(i) | Apple 公式（2026-11-30確認） | — |
| Google Play のサブスク表示・解約方法 | Play Console Help「Create and manage subscriptions」（2026-11-30確認） | — |
| 個人データの生成AIへの入力 | 個人情報保護委員会 Q&A 3-3（2026-11-30確認） | — |

製品側リポジトリ（mealier-analysis 等）はこの作業環境から読み取れなかったため、コードの事実は 08_sources_and_assumptions.json の固定SHA監査記録（T01〜T15, T23）に限定した。

## 4. 検証結果（ローカル、2026-11-30）

| 項目 | 結果 |
| --- | --- |
| `npm run typecheck` | 合格 |
| `npm test` | 最終コードで3回連続144件中144件合格（新規 `tests/integration-positioning.test.mjs` 5件を含む）。途中の1回で既存の `growth-web.test.mjs` が1件失敗（不安定なテスト。下記） |
| `npm run build` | 合格。`/insights` は17本を静的生成 |
| 内部リンク・アンカー | `out/` の35ページ・1,742リンクで切れ0件 |
| canonical／H1／構造化データ | 変更8ページで自己canonical、H1は1つ、JSON-LDはパース可能（WebPage/Service/Breadcrumb、Article/FAQPage） |
| sitemap | 33URL。変更・新規12URLの lastmod を 2026-11-30 に更新 |
| 表示幅 320/375/390/768/1440 | 変更12ページ×5幅で横スクロールなし。ホームhero の装飾SVGは親要素内でクリップ（既存） |
| Lighthouse（`--enforce --stage=after`、ローカル） | 10ページ中9ページ合格。AIアプリLPのPerformance中央値88（試行88/91/86、目標90）。全ページLCP 3.0秒以下 |

### Lighthouse の補足

同じコンテナで main と本ブランチのAIアプリLPを交互に5回ずつ測定（同一設定、gzipなしの別条件）したところ、Performance は両方78〜79、LCP・TBTも同等だった。DOM要素数は632→783に増えている。変更していないMVPページも1回89を記録しており、88はこの環境の揺れの範囲と判断し、追加の最適化は行っていない。CIで目標未達になる場合は、AIアプリLPの節の統合（例：03 USE CASES と 06 DELIVERABLES）でDOMを減らすことを候補とする。

### 既存の不安定なテスト

`tests/growth-web.test.mjs` の「concurrent duplicate must invoke webhook exactly once」は、未変更の main でも30回中5回失敗した（本ブランチは30回中4回）。今回の変更とは無関係で、Growth Web 問い合わせAPIの同時実行の扱いに起因すると考えられる。

## 5. 残課題

- 本番公開前に、Cloudflare Preview で問い合わせフォームの `guide` 受け付け（新3記事）を確認する。
- Search Console に新3URLを登録し、90日後に page×query を確認する。
- AI Sports Trainer の台帳完了率・処理時間を公開するかは、代表者の判断を待つ（公開する場合も精度とは分けて表示）。
- 点検写真レポートの説明用デモ（架空の現場であることを明示）と旧A09記事は、今回の主要施策の反応を見てから判断する。
- 協業資料の候補企業への送付は、別途の明示的な指示があるまで行わない。

## 6. 代表者レビューで確認する点（目安）

| 対象 | 確認すること | 目安 |
| --- | --- | --- |
| 事例ページ | 処理設計・課金・計測の記述が、現在の本番アプリと一致しているか。Firebase・RevenueCat・MediaPipe の名称を公開してよいか | 30分 |
| 動画解析LP | 骨格APIとの比較、AIコーチング節の表現 | 15分 |
| AIアプリLP | 対象顧客4類型、分担の書き方 | 15分 |
| 画像LP | 点検写真の節（実績なしの表現と相談導線） | 10分 |
| 新規3記事 | 計算例の仮定、自社アプリの記述 | 各15分 |
| 協業資料 | 分担表と対象外、社内用付録の削除 | 15分 |

## 7. 独立レビュー（2026-11-30）

- 添付bundleとpatchのSHA-256を照合し、元コミットの親が現行mainと一致すること、取り込んだtreeが元コミットと一致することを確認。
- 公開リポジトリに内部の数値を残さないため、テスト内の非公開の具体値を取り除き、主張の種類に基づく検査に変更。元コミットは公開ブランチの祖先に含めない。
- Firebase、RevenueCat、MediaPipeは製品リポジトリの固定SHAにある実装を確認済み。製品名・技術名は実装の説明に限定し、現在の本番全体や性能を保証しない。未評価軸の除外は一部競技、処理時間制御は処理段階に応じた動作と明記した。
- 相談CTAのサービス指定と遷移先を揃え、AI開発ハブへのリンク文言を現行の個別見積もり方針に合わせた。既存の公開料金・提供範囲・3サービス体系は維持。
- 内部の監査数値、社内の案件単価、協業候補企業、非公開の協業資料は公開しない。製品側への書き込み・営業連絡・実際の外部通知は行わない。

### 独立レビュー後の検証
- 型検査・自動テスト144/144・静的ビルド成功。初回は変更したCTAに対する旧テスト期待値を更新。別の実行では既存Growth Web同時送信テストが失敗し、再実行で全件合格。Growth Webのテストや実装は変更していない。
- Chromeで変更12ページ×375/1440pxの24条件でH1・canonical・横はみ出し・JS例外を確認。新規3記事からの実リンク遷移・相談テーマ選択・ローカル模擬問い合わせのsource/guide/service・成功イベント、およびAIアプリLPのhero CTAを確認。実通知・外部分析送信なし。
- 新しいLighthouse実測は未実施。元のOpus検証でAIアプリLPのPerformanceが88だったため、CIによる確認が必要。本番公開やマージはしない。
