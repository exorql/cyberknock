/**
 * Published reference prices for AI / new-service development (all excluding tax).
 * The hub (/ai-development) and the four specialist pages read from this single
 * definition so that scope and price never drift between parent and child pages.
 * These are reference prices for an estimate, not market prices or order history.
 */

export const pricingTaxNote = "税別"

/** Fixed-scope assessment for image / video AI. Optional step before production development. */
export const practicalityAssessment = {
  name: "画像・動画AI実用性判定",
  priceManYen: 60,
  price: "60万円",
  audience: "手元の画像や録画でAI機能を公開できるか、本開発の前に判断したい事業責任者や開発会社向けです。",
  requirements: "利用権限のある素材、成功例と失敗例、業務上の正解を判断できる方をご用意ください。画像認識・画像解析では、照明や撮影角度をそろえた場合と変えた場合で、誤検出・見逃しと人の確認が必要な条件を調べます。",
  scope: "1用途・1種類の入力・1種類の出力に絞り、最大2方式を比較。判定する場面などを1評価単位と定め、最大30単位、かつ動画は合計15分または画像は50枚までとします。",
  delivery: "評価仕様、データと方式の版、再現手順、失敗例、原価・遅延と測定できなかった項目をレポートにまとめます。60分の報告会で、採用・条件付き採用・見送りの根拠と次の検証条件を説明します。",
  exclusions: "大量の正解付け、独自モデルの学習、画面開発・本番連携は個別見積もりです。判定は合意した評価素材と条件に限ります。",
} as const

export type DevelopmentStageId = "small-validation" | "poc" | "mvp" | "production" | "continuous"

export type DevelopmentStage = {
  id: DevelopmentStageId
  title: string
  price: string
  audience: string
  scope: string
}

export const developmentStages: readonly DevelopmentStage[] = [
  {
    id: "small-validation",
    title: "小規模技術検証",
    price: "30万〜80万円",
    audience: "手元の動画・画像で、AIを業務に使えるか判断したい方へ。",
    scope: "画像・動画AI実用性判定は、この範囲に含まれる標準商品です。対象や評価方法が標準条件を外れるときは、必要な検証項目に合わせて見積もります。",
  },
  {
    id: "poc",
    title: "本格PoC",
    price: "80万〜250万円",
    audience: "評価基準を定め、本開発の投資判断をしたい方へ。",
    scope: "成果物：試作パイプライン、定量評価・本開発の要件整理。評価範囲は事前合意。",
  },
  {
    id: "mvp",
    title: "新規事業MVP開発",
    price: "300万〜800万円",
    audience: "標準500万円。自社の顧客に新しいサービスを試してもらいたい事業責任者向けです。",
    scope: "中心機能を一つに絞ったWebサービス、認証・管理画面、利用計測、運用手順と改善計画を納品します。課金の要否は事前に確認し、両OSのアプリや複雑な連携は別途見積もります。",
  },
  {
    id: "production",
    title: "本開発・既存システム統合",
    price: "個別見積もり",
    audience: "商用環境への導入や既存システムとの連携を進めたい方へ。",
    scope: "成果物：要件に応じた実装・テスト・リリース支援。",
  },
  {
    id: "continuous",
    title: "継続開発・運用改善",
    price: "個別見積もり",
    audience: "AI機能の追加・改修や、公開後の機能改善を進めたい方へ。",
    scope: "対象機能、実装範囲、運用分担に応じて個別に見積もります。必要な品質評価は開発・改修の工程に含めます。",
  },
]

export function developmentStage(id: DevelopmentStageId): DevelopmentStage {
  const stage = developmentStages.find((item) => item.id === id)
  if (!stage) throw new Error("unknown development stage: " + id)
  return stage
}

/** Standard web MVP plan. Web only; both mobile OS apps are always estimated separately. */
export const mvpPlan = {
  rangeManYen: [300, 800] as const,
  standardManYen: 500,
  range: "300万〜800万円",
  standard: "標準500万円",
  includes: ["中心機能1つのWebサービス", "認証（ログイン）", "管理画面", "利用計測", "運用手順", "改善計画"],
  confirm: "課金の要否、利用者と権限、扱うデータ、公開先は着手前に確認します。",
  separate: "両OS（iOS・Android）のアプリ、複雑な外部連携、大規模なデータ移行、合意範囲を超える機能は別途見積もりです。",
} as const

export const freeConsultationScope =
  "初回相談・概算は無料です。必要に応じて30分以内・1回の面談で、目的と開発範囲を確認します。実データの解析、コード調査、比較検証は、取り扱いと費用を合意してから有償で実施します。"

export const pricingDisclaimer =
  "上記の価格帯は個別見積もりのための税別の参考費用です。固定料金や認識精度の保証ではありません。"
