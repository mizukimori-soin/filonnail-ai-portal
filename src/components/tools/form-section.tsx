interface FormSectionProps {
  children: React.ReactNode
  onSubmit: (e: React.FormEvent) => void
  isLoading: boolean
  submitLabel?: string
}

export function FormSection({ children, onSubmit, isLoading, submitLabel = '生成する' }: FormSectionProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {children}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-rose-500 hover:bg-rose-600 disabled:bg-rose-300 text-white font-medium py-2.5 px-4 rounded-lg transition-colors text-sm"
      >
        {isLoading ? '生成中…' : submitLabel}
      </button>
    </form>
  )
}

interface FieldProps {
  label: string
  required?: boolean
  children: React.ReactNode
  error?: string
}

export function Field({ label, required, children, error }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-rose-500 ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
