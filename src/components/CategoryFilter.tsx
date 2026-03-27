'use client'

import { CATEGORIES } from '@/lib/constants'

type Props = {
  value: string
  onChange: (v: string) => void
}

export default function CategoryFilter({ value, onChange }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {CATEGORIES.map(cat => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className="rounded-full px-3 py-1 text-xs font-medium transition-all"
          style={
            value === cat
              ? { background: 'var(--pink-dark)', color: '#fff' }
              : {
                  background: 'var(--cream)',
                  color: 'var(--foreground)',
                  border: '1px solid var(--border)',
                }
          }
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
