'use client'

import { useState, useEffect, useCallback } from 'react'
import DyeCodeCard from '@/components/DyeCodeCard'
import AddDyeCodeModal from '@/components/AddDyeCodeModal'
import SearchBar from '@/components/SearchBar'
import CategoryFilter from '@/components/CategoryFilter'
import { CATEGORIES } from '@/lib/constants'

export type DyeCode = {
  id: number
  outfitName: string
  code: string
  category: string
  description: string | null
  imageUrl: string | null
  createdAt: string
  upvotes: number
}

export default function HomePage() {
  const [dyeCodes, setDyeCodes] = useState<DyeCode[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('全部')
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)

  const fetchCodes = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (category !== '全部') params.set('category', category)
    const res = await fetch(`/api/dye-codes?${params}`)
    const data = await res.json()
    setDyeCodes(data)
    setLoading(false)
  }, [search, category])

  useEffect(() => {
    const timer = setTimeout(fetchCodes, 300)
    return () => clearTimeout(timer)
  }, [fetchCodes])

  const handleAdded = () => {
    setShowAdd(false)
    fetchCodes()
  }

  const handleUpvote = async (id: number) => {
    await fetch(`/api/dye-codes/${id}`, { method: 'PATCH' })
    setDyeCodes(prev =>
      prev.map(d => (d.id === id ? { ...d, upvotes: d.upvotes + 1 } : d))
    )
  }

  const handleDelete = async (id: number) => {
    await fetch(`/api/dye-codes/${id}`, { method: 'DELETE' })
    setDyeCodes(prev => prev.filter(d => d.id !== id))
  }

  const handleUpdate = (updated: DyeCode) => {
    setDyeCodes(prev => prev.map(d => (d.id === updated.id ? updated : d)))
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header
        className="sticky top-0 z-10 border-b px-4 py-3 flex items-center justify-between gap-4"
        style={{
          background: 'var(--cream)',
          borderColor: 'var(--border)',
          boxShadow: '0 2px 8px rgba(240,160,184,0.15)',
        }}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🌸</span>
          <div>
            <h1 className="font-bold text-lg leading-tight" style={{ color: 'var(--pink-dark)' }}>
              无限暖暖 染色码图书馆
            </h1>
            <p className="text-xs opacity-60">Infinity Nikki Dye Code Library · by 鲸妞妞</p>
          </div>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ background: 'var(--pink-dark)' }}
        >
          <span className="text-base">+</span>
          投稿染色码
        </button>
      </header>

      {/* Filters */}
      <div className="px-4 pt-4 pb-2">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Results count */}
      <div className="px-4 py-2 text-xs opacity-50">
        {loading ? '加载中...' : `共 ${dyeCodes.length} 条染色码`}
      </div>

      {/* Grid */}
      <main className="px-4 pb-8">
        {loading ? (
          <div className="flex justify-center py-16 text-sm opacity-40">加载中...</div>
        ) : dyeCodes.length === 0 ? (
          <div className="flex flex-col items-center py-16 gap-3 opacity-40">
            <span className="text-4xl">🎨</span>
            <p className="text-sm">暂无染色码，来投稿第一条吧！</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {dyeCodes.map(d => (
              <DyeCodeCard
                key={d.id}
                dyeCode={d}
                onUpvote={handleUpvote}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))}
          </div>
        )}
      </main>

      {showAdd && (
        <AddDyeCodeModal onClose={() => setShowAdd(false)} onAdded={handleAdded} />
      )}
    </div>
  )
}
