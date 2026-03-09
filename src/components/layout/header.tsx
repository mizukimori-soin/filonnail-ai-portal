'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'

export function Header() {
  const pathname = usePathname()
  const isTop = pathname === '/'

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
        {!isTop && (
          <Link
            href="/"
            className="text-gray-500 hover:text-gray-700 flex items-center gap-1 text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            戻る
          </Link>
        )}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-rose-500 font-semibold text-lg">filonnail</span>
          <span className="text-gray-400 text-sm">AIポータル</span>
        </Link>
      </div>
    </header>
  )
}
