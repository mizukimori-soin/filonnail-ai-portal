'use client'

import { useState } from 'react'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { FormSection, Field } from '@/components/tools/form-section'
import { ResultPanel, ResultSection } from '@/components/tools/result-panel'
import { LoadingState } from '@/components/tools/loading-state'
import { Textarea } from '@/components/ui/textarea'
import type { HpbInput, HpbOutput } from '@/types/tools'

const TASTES = ['韓国系', '上品', 'ニュアンス', 'ワンホン']

export default function HpbPage() {
  const [form, setForm] = useState<HpbInput>({
    menuName: '',
    price: '',
    duration: '',
    sellingPoints: '',
    target: '',
    taste: '上品',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<HpbOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const set = (key: keyof HpbInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)

    if (!form.menuName) return setError('メニュー名を入力してください。')
    if (!form.price) return setError('価格を入力してください。')
    if (!form.duration) return setError('所要時間を入力してください。')
    if (!form.sellingPoints) return setError('アピールポイントを入力してください。')
    if (!form.target) return setError('ターゲットを入力してください。')

    setIsLoading(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool: 'hpb', input: form }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setResult(data.result as HpbOutput)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました。')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <PageWrapper title="クーポン文作成" description="ホットペッパービューティー掲載用の文章を生成します">
      <FormSection onSubmit={handleSubmit} isLoading={isLoading}>
        <Field label="メニュー名" required>
          <input
            type="text"
            placeholder="例: オフィスジェルネイル"
            value={form.menuName}
            onChange={set('menuName')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="価格" required>
            <input
              type="text"
              placeholder="例: 8,800円〜"
              value={form.price}
              onChange={set('price')}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </Field>
          <Field label="所要時間" required>
            <input
              type="text"
              placeholder="例: 90分"
              value={form.duration}
              onChange={set('duration')}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </Field>
        </div>
        <Field label="アピールポイント" required>
          <Textarea
            placeholder="例: 長持ち処方、オフ不要、丁寧なヒアリング"
            value={form.sellingPoints}
            onChange={set('sellingPoints')}
            rows={3}
            className="text-sm"
          />
        </Field>
        <Field label="ターゲット" required>
          <input
            type="text"
            placeholder="例: 30代OL、ナチュラル系が好きな方"
            value={form.target}
            onChange={set('target')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </Field>
        <Field label="世界観">
          <select
            value={form.taste}
            onChange={set('taste')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          >
            {TASTES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
      </FormSection>

      {isLoading && <LoadingState />}

      {result && (
        <ResultPanel>
          <ResultSection
            label="タイトル案（10個）"
            copyText={result.titles.map((t, i) => `${i + 1}. ${t}`).join('\n')}
          >
            <ol className="space-y-1.5 list-decimal list-inside">
              {result.titles.map((t, i) => <li key={i}>{t}</li>)}
            </ol>
          </ResultSection>
          <ResultSection
            label="説明文（3案）"
            copyText={result.descriptions.join('\n\n---\n\n')}
          >
            <div className="space-y-4">
              {result.descriptions.map((d, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">案{i + 1}</p>
                  <p className="text-sm whitespace-pre-wrap">{d}</p>
                </div>
              ))}
            </div>
          </ResultSection>
          <ResultSection
            label="短い訴求フレーズ（5個）"
            copyText={result.catchphrases.join('\n')}
          >
            <ul className="space-y-1">
              {result.catchphrases.map((c, i) => (
                <li key={i} className="text-rose-600 font-medium">{c}</li>
              ))}
            </ul>
          </ResultSection>
        </ResultPanel>
      )}
    </PageWrapper>
  )
}
