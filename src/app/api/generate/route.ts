import { NextRequest, NextResponse } from 'next/server'
import { anthropic, DEFAULT_MODEL, MAX_TOKENS } from '@/lib/anthropic'
import { buildPrompt } from '@/prompts'
import type { GenerateRequest, GenerateResponse } from '@/types/tools'

export async function POST(req: NextRequest): Promise<NextResponse<GenerateResponse>> {
  // APIキー未設定チェック
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { success: false, error: 'サービスの設定が完了していません。管理者にお問い合わせください。' },
      { status: 500 }
    )
  }

  let body: GenerateRequest
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { success: false, error: '入力内容を確認してください。' },
      { status: 400 }
    )
  }

  const { tool, input } = body

  if (!tool || !input) {
    return NextResponse.json(
      { success: false, error: '入力内容を確認してください。' },
      { status: 400 }
    )
  }

  try {
    const { system, user } = buildPrompt(tool, input)

    const message = await anthropic.messages.create({
      model: DEFAULT_MODEL,
      max_tokens: MAX_TOKENS,
      system,
      messages: [{ role: 'user', content: user }],
    })

    const textContent = message.content.find((c) => c.type === 'text')
    if (!textContent || textContent.type !== 'text') {
      return NextResponse.json(
        { success: false, error: '結果の処理に失敗しました。再度お試しください。' },
        { status: 500 }
      )
    }

    // JSON解析（コードブロックを除去してパース）
    let rawText = textContent.text.trim()
    rawText = rawText.replace(/^```json\s*/i, '').replace(/\s*```$/, '')

    let result: GenerateResponse['result']
    try {
      result = JSON.parse(rawText)
    } catch {
      return NextResponse.json(
        { success: false, error: '結果の処理に失敗しました。再度お試しください。' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, result })
  } catch (error: unknown) {
    console.error('Claude API error:', error)

    const isAnthropicError =
      error !== null &&
      typeof error === 'object' &&
      'status' in error &&
      typeof (error as { status: unknown }).status === 'number'

    if (isAnthropicError) {
      const status = (error as { status: number }).status
      if (status === 401) {
        return NextResponse.json(
          { success: false, error: 'サービスの設定が完了していません。管理者にお問い合わせください。' },
          { status: 500 }
        )
      }
    }

    return NextResponse.json(
      { success: false, error: 'AIとの通信に失敗しました。しばらく経ってから再度お試しください。' },
      { status: 500 }
    )
  }
}
