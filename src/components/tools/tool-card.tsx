import Link from 'next/link'
import type { ToolMeta } from '@/types/tools'

export function ToolCard({ tool }: { tool: ToolMeta }) {
  return (
    <Link
      href={tool.href}
      className="group flex items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 hover:border-rose-200 hover:shadow-sm transition-all"
    >
      <div className="text-2xl shrink-0">{tool.icon}</div>
      <div>
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-rose-600 transition-colors">
          {tool.title}
        </h3>
        <p className="mt-0.5 text-xs text-gray-500">{tool.description}</p>
      </div>
    </Link>
  )
}
