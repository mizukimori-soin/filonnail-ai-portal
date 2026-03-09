import { ToolCard } from '@/components/tools/tool-card'
import type { ToolMeta } from '@/types/tools'

const TOOLS: ToolMeta[] = [
  {
    id: 'sns',
    title: 'SNS投稿作成',
    description: 'Instagram投稿文・フック・ハッシュタグを一括生成',
    icon: '📸',
    href: '/tools/sns',
  },
  {
    id: 'reviews',
    title: '口コミ分析',
    description: '口コミをまとめて分析し、改善点とSNS素材を抽出',
    icon: '⭐',
    href: '/tools/reviews',
  },
  {
    id: 'sales',
    title: '売上分析',
    description: 'CSVをアップロードしてAIに売上データを分析させる',
    icon: '📊',
    href: '/tools/sales',
  },
  {
    id: 'hpb',
    title: 'クーポン文作成',
    description: 'ホットペッパービューティー掲載用のタイトル・説明文を生成',
    icon: '✂️',
    href: '/tools/hpb',
  },
  {
    id: 'recruit',
    title: '採用文作成',
    description: '求人文・スカウトメッセージ・面接訴求ポイントを生成',
    icon: '💼',
    href: '/tools/recruit',
  },
]

export default function HomePage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">AIツール一覧</h1>
        <p className="mt-2 text-sm text-gray-500">
          業務に合わせたツールを選んでご利用ください
        </p>
      </div>
      <div className="space-y-3">
        {TOOLS.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
      <p className="mt-8 text-xs text-gray-400 text-center">
        AI出力は必ず確認・修正してから使用してください
      </p>
    </main>
  )
}
