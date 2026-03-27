'use client'

type Props = {
  value: string
  onChange: (v: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm opacity-40">🔍</span>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="搜索服装名称、染色码..."
        className="w-full rounded-full border py-2 pl-9 pr-4 text-sm outline-none focus:ring-2"
        style={{
          background: 'var(--cream)',
          borderColor: 'var(--border)',
          color: 'var(--foreground)',
          // @ts-expect-error css variable
          '--tw-ring-color': 'var(--pink)',
        }}
      />
    </div>
  )
}
