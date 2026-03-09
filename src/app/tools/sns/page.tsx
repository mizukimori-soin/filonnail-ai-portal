'use client'

import { useState } from 'react'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { FormSection, Field } from '@/components/tools/form-section'
import { ResultPanel, ResultSection } from '@/components/tools/result-panel'
import { LoadingState } from '@/components/tools/loading-state'
import { Textarea } from '@/components/ui/textarea'
import type { SnsInput, SnsOutput } from '@/types/tools'

const POST_TYPES = ['フィード', 'ストーリー', 'リール']
const TONES = ['やわらかい', '上品', '親しみ', 'お任せ']

export default function SnsPage() {
  const [form, setForm] = useState<SnsInput>({
    postType: 'フィード',
    theme: '',
    target: '',
    message: '',
    storeName: '',
    tone: 'やわらかい',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<SnsOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const set = (key: keyof SnsInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)

    if (!form.theme) return setError('テーマを入力してください。')
    if (!form.target) return setError('ターゲットを入力してください。')
    if (!form.message) return setError('伝えたい内容を入力してください。')
    if (!form.storeName) return setError('店舗名を入力してください。')

    setIsLoading(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool: 'sns', input: form }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setResult(data.result as SnsOutput)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました。')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <PageWrapper title="SNS投稿作成" description="Instagram投稿コンテンツをAIが生成します">
      <FormSection onSubmit={handleSubmit} isLoading={isLoading}>
        <Field label="投稿種別" required>
          <select
            value={form.postType}
            onChange={set('postType')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          >
            {POST_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="テーマ" required>
          <input
            type="text"
            placeholder="例: 春ニュアンスネイル、オフィスネイル"
            value={form.theme}
            onChange={set('theme')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </Field>
        <Field label="ターゲット" required>
          <input
            type="text"
            placeholder="例: 20代後半OL、上品系が好きな方"
            value={form.target}
            onChange={set('target')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </Field>
        <Field label="伝えたい内容" required>
          <Textarea
            placeholder="例: 春限定デザイン登場。柔らかいピンクとベージュのグラデーション"
            value={form.message}
            onChange={set('message')}
            rows={3}
            className="text-sm"
          />
        </Field>
        <Field label="店舗名" required>
          <input
            type="text"
            placeholder="例: filonnail銀座店"
            value={form.storeName}
            onChange={set('storeName')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </Field>
        <Field label="文体">
          <select
            value={form.tone}
            onChange={set('tone')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          >
            {TONES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
      </FormSection>

      {isLoading && <LoadingState />}

      {result && (
        <ResultPanel>
          <ResultSection label="冒頭フック" copyText={result.hook}>
            <p className="whitespace-pre-wrap">{result.hook}</p>
          </ResultSection>
          <ResultSection label="投稿本文" copyText={result.body}>
            <p className="whitespace-pre-wrap">{result.body}</p>
          </ResultSection>
          <ResultSection label="画像テキスト" copyText={result.imageText}>
            <p>{result.imageText}</p>
          </ResultSection>
          <ResultSection
            label="ハッシュタグ"
            copyText={result.hashtags.map((h) => `#${h.replace(/^#/, '')}`).join(' ')}
          >
            <div className="flex flex-wrap gap-1.5">
              {result.hashtags.map((tag, i) => (
                <span key={i} className="text-xs bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full">
                  #{tag.replace(/^#/, '')}
                </span>
              ))}
            </div>
          </ResultSection>
        </ResultPanel>
      )}
    </PageWrapper>
  )
}
