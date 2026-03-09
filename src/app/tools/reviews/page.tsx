'use client'

import { useState } from 'react'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { FormSection, Field } from '@/components/tools/form-section'
import { ResultPanel, ResultSection } from '@/components/tools/result-panel'
import { LoadingState } from '@/components/tools/loading-state'
import { Textarea } from '@/components/ui/textarea'
import type { ReviewsInput, ReviewsOutput } from '@/types/tools'

type Mode = 'url' | 'manual'

export default function ReviewsPage() {
  const [mode, setMode] = useState<Mode>('url')

  // URL モード
  const [url, setUrl] = useState('')
  const [storeName, setStoreName] = useState('')
  const [focus, setFocus] = useState('')

  // 手動入力モード
  const [form, setForm] = useState<ReviewsInput>({ reviews: '', storeName: '', focus: '' })

  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<ReviewsOutput | null>(null)
  const [reviewCount, setReviewCount] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  const set = (key: keyof ReviewsInput) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }))

  // URL モードの送信
  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)
    setReviewCount(null)

    if (!url.trim()) return setError('URLを入力してください。')
    if (!url.includes('beauty.hotpepper.jp')) return setError('ホットペッパービューティーのURLを入力してください。')
    if (!storeName.trim()) return setError('店舗名を入力してください。')

    setIsLoading(true)
    try {
      const res = await fetch('/api/analyze-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, storeName, focus }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setResult(data.result as ReviewsOutput)
      setReviewCount(data.reviewCount ?? null)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました。')
    } finally {
      setIsLoading(false)
    }
  }

  // 手動モードの送信
  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)
    setReviewCount(null)

    if (!form.reviews.trim()) return setError('口コミを入力してください。')
    if (!form.storeName.trim()) return setError('店舗名を入力してください。')

    setIsLoading(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool: 'reviews', input: form }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setResult(data.result as ReviewsOutput)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました。')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <PageWrapper title="口コミ分析" description="HPBのURLまたは口コミテキストをもとにAIが分析します">

      {/* モード切り替え */}
      <div className="flex rounded-lg border border-gray-200 overflow-hidden mb-6">
        {(['url', 'manual'] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setMode(m); setResult(null); setError(null) }}
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              mode === m
                ? 'bg-rose-500 text-white'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            {m === 'url' ? '🔗 HPB URLから分析' : '✍️ 直接入力'}
          </button>
        ))}
      </div>

      {/* URL モード */}
      {mode === 'url' && (
        <FormSection onSubmit={handleUrlSubmit} isLoading={isLoading} submitLabel="URLから口コミを取得して分析">
          <Field label="HPBの口コミページURL" required>
            <input
              type="url"
              placeholder="https://beauty.hotpepper.jp/kr/slnH○○○○○○○/review/"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
            <p className="text-xs text-gray-400 mt-1">
              HPBの口コミページ（/review/で終わるURL）を貼り付けてください
            </p>
          </Field>
          <Field label="店舗名" required>
            <input
              type="text"
              placeholder="例: filonnail銀座店"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </Field>
          <Field label="分析の重点（任意）">
            <input
              type="text"
              placeholder="例: 施術時間、スタッフ対応"
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </Field>
          {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
        </FormSection>
      )}

      {/* 手動入力モード */}
      {mode === 'manual' && (
        <FormSection onSubmit={handleManualSubmit} isLoading={isLoading}>
          <Field label="店舗名" required>
            <input
              type="text"
              placeholder="例: filonnail銀座店"
              value={form.storeName}
              onChange={set('storeName')}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </Field>
          <Field label="口コミ（まとめて貼り付け）" required>
            <Textarea
              placeholder="口コミをコピー＆ペーストしてください（複数可）"
              value={form.reviews}
              onChange={set('reviews')}
              rows={8}
              className="text-sm"
            />
          </Field>
          <Field label="分析の重点（任意）">
            <input
              type="text"
              placeholder="例: 施術時間、スタッフ対応"
              value={form.focus ?? ''}
              onChange={set('focus')}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </Field>
          {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
        </FormSection>
      )}

      {isLoading && (
        <div className="mt-6">
          {mode === 'url' && (
            <p className="text-xs text-gray-400 mb-3 text-center">
              HPBから口コミを取得中です（複数ページ対応）…
            </p>
          )}
          <LoadingState />
        </div>
      )}

      {result && (
        <>
          {reviewCount != null && reviewCount > 0 && (
            <p className="mt-6 text-xs text-gray-400 text-center">
              約 {reviewCount} 件の口コミを分析しました
            </p>
          )}
          <ResultPanel>
            <ResultSection
              label="よく褒められている点 TOP5"
              copyText={result.strengths.map((s, i) => `${i + 1}. ${s}`).join('\n')}
            >
              <ol className="space-y-1 list-decimal list-inside">
                {result.strengths.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </ResultSection>
            <ResultSection
              label="改善余地のある点 TOP5"
              copyText={result.improvements.map((s, i) => `${i + 1}. ${s}`).join('\n')}
            >
              <ol className="space-y-1 list-decimal list-inside">
                {result.improvements.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </ResultSection>
            <ResultSection
              label="SNS・LPに使える顧客の言葉"
              copyText={result.customerVoices.join('\n')}
            >
              <ul className="space-y-2">
                {result.customerVoices.map((v, i) => (
                  <li key={i} className="pl-3 border-l-2 border-rose-200 italic text-gray-600">{v}</li>
                ))}
              </ul>
            </ResultSection>
            <ResultSection
              label="改善アクション案"
              copyText={result.actions.map((a, i) => `${i + 1}. ${a}`).join('\n')}
            >
              <ol className="space-y-1 list-decimal list-inside">
                {result.actions.map((a, i) => <li key={i}>{a}</li>)}
              </ol>
            </ResultSection>
          </ResultPanel>
        </>
      )}
    </PageWrapper>
  )
}
