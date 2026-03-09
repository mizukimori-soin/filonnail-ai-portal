import type { SalesInput } from '@/types/tools'

export function buildSalesPrompt(input: SalesInput): { system: string; user: string } {
  const perspectives = input.perspective?.join('・') ?? '総合的な視点'

  return {
    system: `
あなたはネイルサロン経営の数値分析の専門家です。
売上データから経営改善に役立つ洞察を提供してください。
分析視点: ${input.unit}別、${perspectives}
出力はJSON形式のみで返してください（余分な説明不要）。

出力形式:
{
  "summary": "今月の要点（2〜3文の短い要約）",
  "concerns": "気になる数字や傾向（箇条書き形式で2〜3点）",
  "hypotheses": "数字の背景にある原因仮説（箇条書き形式で2〜3点）",
  "actions": "次のアクション案（箇条書き形式で3点）",
  "additionalMetrics": "追加確認を推奨する指標（あれば）"
}
    `.trim(),
    user: `
分析単位: ${input.unit}
分析視点: ${perspectives}

売上データ（CSV）:
${input.csvText}

上記データを分析してください。
    `.trim(),
  }
}

// filonnailブランドルール
// - 数字は具体的に言及するが、個人名・顧客情報は扱わない
// - 改善提案はスタッフが前向きになれる表現で
// - 仮説は断定せず「可能性があります」などの表現を使用
