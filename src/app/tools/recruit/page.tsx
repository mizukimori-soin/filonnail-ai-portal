'use client'

import { useState } from 'react'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { FormSection, Field } from '@/components/tools/form-section'
import { ResultPanel, ResultSection } from '@/components/tools/result-panel'
import { LoadingState } from '@/components/tools/loading-state'
import { Textarea } from '@/components/ui/textarea'
import type { RecruitInput, RecruitOutput } from '@/types/tools'

const EXPERIENCES = ['経験者', '未経験者', '両方']

export default function RecruitPage() {
  const [form, setForm] = useState<RecruitInput>({
    position: '',
    experience: '経験者',
    storeName: '',
    strengths: '',
    conditions: '',
    appeal: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<RecruitOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const set = (key: keyof RecruitInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)

    if (!form.position) return setError('募集職種を入力してください。')
    if (!form.storeName) return setError('店舗名を入力してください。')
    if (!form.strengths) return setError('職場の強みを入力してください。')
    if (!form.conditions) return setError('条件を入力してください。')
    if (!form.appeal) return setError('応募者へのアピールを入力してください。')

    setIsLoading(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool: 'recruit', input: form }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setResult(data.result as RecruitOutput)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました。')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <PageWrapper title="採用文作成" description="求人文・スカウトメッセージ・面接訴求ポイントを生成します">
      <FormSection onSubmit={handleSubmit} isLoading={isLoading}>
        <Field label="募集職種" required>
          <input
            type="text"
            placeholder="例: ネイリスト、フロントスタッフ"
            value={form.position}
            onChange={set('position')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </Field>
        <Field label="経験" required>
          <select
            value={form.experience}
            onChange={set('experience')}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          >
            {EXPERIENCES.map((e) => <option key={e}>{e}</option>)}
          </select>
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
        <Field label="職場の強み・特徴" required>
          <Textarea
            placeholder="例: 技術研修が充実、残業なし、スタッフ仲が良い"
            value={form.strengths}
            onChange={set('strengths')}
            rows={3}
            className="text-sm"
          />
        </Field>
        <Field label="条件（給与・時間等）" required>
          <Textarea
            placeholder="例: 月給25万〜、週4〜OK、交通費全額支給"
            value={form.conditions}
            onChange={set('conditions')}
            rows={2}
            className="text-sm"
          />
        </Field>
        <Field label="応募者へのアピール" required>
          <Textarea
            placeholder="例: 成長できる環境、filonnailブランドで働ける誇り"
            value={form.appeal}
            onChange={set('appeal')}
            rows={3}
            className="text-sm"
          />
        </Field>
        {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
      </FormSection>

      {isLoading && <LoadingState />}

      {result && (
        <ResultPanel>
          <ResultSection label="募集キャッチコピー" copyText={result.catchCopy}>
            <p className="text-base font-medium text-rose-600">{result.catchCopy}</p>
          </ResultSection>
          <ResultSection label="求人文" copyText={result.jobPost}>
            <p className="whitespace-pre-wrap">{result.jobPost}</p>
          </ResultSection>
          <ResultSection label="スカウトメッセージ" copyText={result.scoutMessage}>
            <p className="whitespace-pre-wrap">{result.scoutMessage}</p>
          </ResultSection>
          <ResultSection label="面接時の訴求ポイント" copyText={result.interviewPoints}>
            <p className="whitespace-pre-wrap">{result.interviewPoints}</p>
          </ResultSection>
        </ResultPanel>
      )}
    </PageWrapper>
  )
}
