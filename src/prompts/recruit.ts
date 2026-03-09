import type { RecruitInput } from '@/types/tools'

export function buildRecruitPrompt(input: RecruitInput): { system: string; user: string } {
  return {
    system: `
あなたはネイルサロン業界の採用コンサルタントです。
filonnailの採用文章を作成してください。
以下のルールで出力してください：
- ネイリストとして働くことへの誇りと魅力を伝える
- 応募者が「ここで働きたい」と思える温かみのある文章
- 業界経験: ${input.experience}向けのトーン
- 出力はJSON形式のみで返してください（余分な説明不要）

出力形式:
{
  "jobPost": "求人文（400〜600文字）",
  "catchCopy": "短い募集キャッチコピー（30文字以内）",
  "scoutMessage": "スカウトメッセージ（200文字程度）",
  "interviewPoints": "面接時の訴求ポイント整理（箇条書き3〜5点）"
}
    `.trim(),
    user: `
募集職種: ${input.position}
経験: ${input.experience}
店舗名: ${input.storeName}
職場の強み・特徴: ${input.strengths}
条件（給与・時間等）: ${input.conditions}
応募者へのアピール: ${input.appeal}

上記をもとに採用文章を作成してください。
    `.trim(),
  }
}

// filonnailブランドルール
// - 「すごい環境」より「丁寧に教える」「一緒に成長できる」の安心感
// - 福利厚生・待遇は正直に、誇張しない
// - 経験者向け: 技術・裁量・キャリアアップをアピール
// - 未経験者向け: サポート体制・教育環境・安心感をアピール
