import type { ReviewsInput } from '@/types/tools'

export function buildReviewsPrompt(input: ReviewsInput): { system: string; user: string } {
  return {
    system: `
あなたはネイルサロン経営コンサルタントです。
口コミを分析し、店舗改善と集客に活かせる洞察を提供してください。
出力はJSON形式のみで返してください（余分な説明不要）。

出力形式:
{
  "strengths": ["よく褒められている点1", "...（TOP5）"],
  "improvements": ["改善余地のある点1", "...（TOP5）"],
  "customerVoices": ["そのまま使える顧客の言葉1", "...（3〜5個）"],
  "actions": ["店舗改善アクション案1", "アクション案2", "アクション案3"]
}
    `.trim(),
    user: `
店舗名: ${input.storeName}
${input.focus ? `分析重点: ${input.focus}` : ''}

口コミ一覧:
${input.reviews}

上記口コミを分析してください。
    `.trim(),
  }
}

// filonnailブランドルール
// - 改善提案はネガティブにならず、「さらなる向上のために」という視点で
// - 顧客の言葉はSNSやLPで使いやすい自然な表現を抽出
// - アクションは現場ですぐ実行できる具体的なものを優先
