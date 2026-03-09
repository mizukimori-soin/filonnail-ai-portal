import Anthropic from '@anthropic-ai/sdk'

// Claude APIクライアント（サーバーサイドのみで使用）
export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// デフォルトモデル
export const DEFAULT_MODEL = 'claude-opus-4-6'
export const MAX_TOKENS = 4096
