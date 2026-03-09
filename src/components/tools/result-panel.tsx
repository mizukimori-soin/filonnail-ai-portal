'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

interface ResultSectionProps {
  label: string
  children: React.ReactNode
  copyText?: string
}

export function ResultSection({ label, children, copyText }: ResultSectionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!copyText) return
    await navigator.clipboard.writeText(copyText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border-b border-gray-100 last:border-0 py-4 first:pt-0">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</h3>
        {copyText && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                コピー完了
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                コピー
              </>
            )}
          </button>
        )}
      </div>
      <div className="text-sm text-gray-700">{children}</div>
    </div>
  )
}

interface ResultPanelProps {
  title?: string
  children: React.ReactNode
}

export function ResultPanel({ title = '生成結果', children }: ResultPanelProps) {
  return (
    <div className="mt-8 bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
      </div>
      <div className="px-5">{children}</div>
    </div>
  )
}
