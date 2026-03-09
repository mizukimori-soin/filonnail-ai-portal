export function LoadingState() {
  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <div className="w-4 h-4 rounded-full border-2 border-rose-300 border-t-rose-500 animate-spin" />
        <span>AIが生成中です。少々お待ちください…</span>
      </div>
      <div className="space-y-3 animate-pulse">
        <div className="h-4 bg-gray-100 rounded w-3/4" />
        <div className="h-4 bg-gray-100 rounded w-full" />
        <div className="h-4 bg-gray-100 rounded w-5/6" />
        <div className="h-4 bg-gray-100 rounded w-2/3" />
      </div>
    </div>
  )
}
