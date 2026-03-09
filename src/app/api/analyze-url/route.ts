import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'
import type { ReviewsOutput } from '@/types/tools'

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!process.env.GOOGLE_API_KEY) {
    return NextResponse.json(
      { success: false, error: 'サービスの設定が完了していません。管理者にお問い合わせください。' },
      { status: 500 }
    )
  }

  const { url, storeName, focus } = await req.json()

  if (!url || !storeName) {
    return NextResponse.json({ success: false, error: 'URLと店舗名を入力してください。' }, { status: 400 })
  }
  if (!url.includes('beauty.hotpepper.jp')) {
    return NextResponse.json(
      { success: false, error: 'ホットペッパービューティーのURLを入力してください。' },
      { status: 400 }
    )
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY)
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      // @ts-expect-error urlContext is supported but not yet in type definitions
      tools: [{ urlContext: {} }],
    })

    const prompt = `
あなたはネイルサロン経営コンサルタントです。
以下のHPB（ホットペッパービューティー）口コミページのURLにアクセスして、口コミを分析してください。

店舗名: ${storeName}
${focus ? `分析重点: ${focus}` : ''}
URL: ${url}

ナビゲーションやUI文字列は無視し、実際の顧客口コミのみを対象に分析し、
店舗改善に活かせる洞察を提供してください。

必ずJSON形式のみで出力してください。前後に説明文を付けないでください。
出力形式（このJSONのみを返す）:
{
  "strengths": ["点1", "点2", "点3", "点4", "点5"],
  "improvements": ["点1", "点2", "点3", "点4", "点5"],
  "customerVoices": ["言葉1", "言葉2", "言葉3"],
  "actions": ["案1", "案2", "案3"]
}
`.trim()

    const result = await model.generateContent(prompt)
    const raw = result.response.text().trim()

    const jsonMatch = raw.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.error('[analyze-url] Gemini raw response:', raw.substring(0, 500))
      throw new Error('No JSON found in Gemini response')
    }

    const output = JSON.parse(jsonMatch[0]) as ReviewsOutput
    return NextResponse.json({
      success: true,
      result: output,
      reviewCount: 0,
    })
  } catch (e) {
    console.error('[analyze-url] gemini error:', e)
    return NextResponse.json(
      { success: false, error: 'AI分析に失敗しました。しばらく経ってから再度お試しください。' },
      { status: 500 }
    )
  }
}
