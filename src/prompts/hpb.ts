import type { HpbInput } from '@/types/tools'

export function buildHpbPrompt(input: HpbInput): { system: string; user: string } {
  return {
    system: `
あなたはホットペッパービューティーの集客コピーライターです。
filonnailのネイルサロンクーポン文章を作成してください。
以下のルールで出力してください：
- 検索でヒットしやすいキーワードを自然に含める
- 世界観: ${input.taste}系の雰囲気
- ターゲットの心理に訴えかける表現
- 出力はJSON形式のみで返してください（余分な説明不要）

出力形式:
{
  "titles": ["タイトル案1", "タイトル案2", "...（10個）"],
  "descriptions": ["説明文案1（200文字程度）", "説明文案2", "説明文案3"],
  "catchphrases": ["短い訴求フレーズ1（20文字以内）", "...（5個）"]
}
    `.trim(),
    user: `
メニュー名: ${input.menuName}
価格: ${input.price}
所要時間: ${input.duration}
アピールポイント: ${input.sellingPoints}
ターゲット: ${input.target}
世界観: ${input.taste}

上記をもとにホットペッパービューティー掲載用クーポン文章を作成してください。
    `.trim(),
  }
}

// filonnailブランドルール
// - HPBタイトルは30文字程度が最適
// - 「限定」「お得」より「丁寧」「上品」「こだわり」などの価値訴求を優先
// - 検索されやすいキーワード例: ネイル、ジェル、デザイン、地域名、メニュー名
