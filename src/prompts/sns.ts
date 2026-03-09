import type { SnsInput } from '@/types/tools'

export function buildSnsPrompt(input: SnsInput): { system: string; user: string } {
  return {
    system: `
あなたはfilonnailのSNS担当です。
filonnailは上品・やわらかい世界観のネイルサロンブランドです。
以下のルールで出力してください：
- 文体: ${input.tone}
- 女性向け、上品、押し付けがましくない
- 絵文字は2〜3個まで
- 1文は短く読みやすく
- 出力はJSON形式のみで返してください（余分な説明不要）

出力形式:
{
  "body": "投稿本文",
  "hook": "冒頭1行フック",
  "hashtags": ["タグ1", "タグ2", "...（10〜15個）"],
  "imageText": "画像1枚目の短文（15文字以内）"
}
    `.trim(),
    user: `
投稿種別: ${input.postType}
テーマ: ${input.theme}
ターゲット: ${input.target}
伝えたい内容: ${input.message}
店舗名: ${input.storeName}

上記をもとにInstagram投稿コンテンツを作成してください。
    `.trim(),
  }
}

// filonnailブランドルール
// - 世界観: 上品・やわらか・女性らしい
// - NG表現: 激安、格安、絶対、完璧、などの強い断定表現
// - OK表現: ふんわり、やわらか、上品、丁寧、など柔らかい形容詞
// - ハッシュタグ: #ネイル #filonnail #ジェルネイル など定番タグを含める
