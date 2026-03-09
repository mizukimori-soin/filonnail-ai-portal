'use client'

import { useState, useRef } from 'react'
import { PageWrapper } from '@/components/layout/page-wrapper'
import { FormSection, Field } from '@/components/tools/form-section'
import { ResultPanel, ResultSection } from '@/components/tools/result-panel'
import { LoadingState } from '@/components/tools/loading-state'
import { parseCsvFile } from '@/lib/csv'
import type { SalesInput, SalesOutput } from '@/types/tools'

const UNITS = ['店舗別', 'スタッフ別', '月次']
const PERSPECTIVES = ['新規', '再来', '単価', '指名']

export default function SalesPage() {
  const [unit, setUnit] = useState('店舗別')
  const [perspectives, setPerspectives] = useState<string[]>([])
  const [fileName, setFileName] = useState<string | null>(null)
  const [csvText, setCsvText] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<SalesOutput | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const togglePerspective = (p: string) =>
    setPerspectives((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p])

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError(null)
    try {
      const text = await parseCsvFile(file)
      setCsvText(text)
      setFileName(file.name)
    } catch {
      setError('CSVファイルの読み込みに失敗しました。ファイル形式を確認してください。')
      setCsvText(null)
      setFileName(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)

    if (!csvText) return setError('CSVファイルを選択してください。')

    setIsLoading(true)
    try {
      const input: SalesInput = { csvText, unit, perspective: perspectives.length > 0 ? perspectives : undefined }
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool: 'sales', input }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setResult(data.result as SalesOutput)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました。')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <PageWrapper title="売上分析" description="CSVをアップロードしてAIが売上データを分析します">
      <FormSection onSubmit={handleSubmit} isLoading={isLoading}>
        <Field label="CSVファイル" required>
          <div
            className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center cursor-pointer hover:border-rose-300 transition-colors"
            onClick={() => fileRef.current?.click()}
          >
            {fileName ? (
              <p className="text-sm text-gray-700">{fileName}</p>
            ) : (
              <>
                <p className="text-sm text-gray-400">クリックしてファイルを選択</p>
                <p className="text-xs text-gray-300 mt-1">.csv ファイルのみ対応</p>
              </>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".csv"
            onChange={handleFile}
            className="hidden"
          />
        </Field>

        <Field label="分析単位" required>
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          >
            {UNITS.map((u) => <option key={u}>{u}</option>)}
          </select>
        </Field>

        <Field label="分析視点（複数選択可）">
          <div className="flex flex-wrap gap-2">
            {PERSPECTIVES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => togglePerspective(p)}
                className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                  perspectives.includes(p)
                    ? 'bg-rose-500 text-white border-rose-500'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-rose-300'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </Field>

        {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
      </FormSection>

      {isLoading && <LoadingState />}

      {result && (
        <ResultPanel>
          <ResultSection label="今月の要点" copyText={result.summary}>
            <p className="whitespace-pre-wrap">{result.summary}</p>
          </ResultSection>
          <ResultSection label="気になる数字" copyText={result.concerns}>
            <p className="whitespace-pre-wrap">{result.concerns}</p>
          </ResultSection>
          <ResultSection label="原因仮説" copyText={result.hypotheses}>
            <p className="whitespace-pre-wrap">{result.hypotheses}</p>
          </ResultSection>
          <ResultSection label="次のアクション" copyText={result.actions}>
            <p className="whitespace-pre-wrap">{result.actions}</p>
          </ResultSection>
          {result.additionalMetrics && (
            <ResultSection label="追加確認推奨指標" copyText={result.additionalMetrics}>
              <p className="whitespace-pre-wrap">{result.additionalMetrics}</p>
            </ResultSection>
          )}
        </ResultPanel>
      )}
    </PageWrapper>
  )
}
