export function Disclaimer() {
  return (
    <div className="mt-10 pt-6 border-t border-gray-200 space-y-2">
      <p className="text-xs text-gray-400 flex gap-2 items-start">
        <span className="shrink-0">⚠️</span>
        AI出力は必ず人が確認・修正してから使用してください。
      </p>
      <p className="text-xs text-gray-400 flex gap-2 items-start">
        <span className="shrink-0">🔒</span>
        個人情報（顧客名・電話番号等）は入力しないでください。
      </p>
    </div>
  )
}
