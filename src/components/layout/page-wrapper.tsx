import { Disclaimer } from '@/components/tools/disclaimer'

interface PageWrapperProps {
  title: string
  description?: string
  children: React.ReactNode
}

export function PageWrapper({ title, description, children }: PageWrapperProps) {
  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
        {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
      </div>
      {children}
      <Disclaimer />
    </main>
  )
}
