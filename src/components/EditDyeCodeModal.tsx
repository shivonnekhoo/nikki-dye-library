'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { CATEGORIES } from '@/lib/constants'
import type { DyeCode } from '@/app/page'

type Props = {
  dyeCode: DyeCode
  onClose: () => void
  onSaved: (updated: DyeCode) => void
}

const FORM_CATEGORIES = CATEGORIES.filter(c => c !== '全部')

export default function EditDyeCodeModal({ dyeCode, onClose, onSaved }: Props) {
  const [outfitName, setOutfitName] = useState(dyeCode.outfitName)
  const [code, setCode] = useState(dyeCode.code)
  const [category, setCategory] = useState(dyeCode.category)
  const [description, setDescription] = useState(dyeCode.description ?? '')
  const [imageUrl, setImageUrl] = useState<string | null>(dyeCode.imageUrl)
  const [imagePreview, setImagePreview] = useState<string | null>(dyeCode.imageUrl)
  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError('')

    const reader = new FileReader()
    reader.onload = ev => setImagePreview(ev.target?.result as string)
    reader.readAsDataURL(file)

    const formData = new FormData()
    formData.append('file', file)

    const res = await fetch('/api/upload', { method: 'POST', body: formData })
    const data = await res.json()

    if (!res.ok) {
      setError(data.error || '上传失败')
      setImagePreview(dyeCode.imageUrl)
    } else {
      setImageUrl(data.url)
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!outfitName.trim() || !code.trim()) {
      setError('服装名称和染色码为必填项')
      return
    }
    setSubmitting(true)
    setError('')

    const res = await fetch(`/api/dye-codes/${dyeCode.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ outfitName, code, category, description, imageUrl }),
    })
    const data = await res.json()

    if (!res.ok) {
      setError(data.error || '保存失败')
      setSubmitting(false)
    } else {
      onSaved(data)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(61,43,31,0.4)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="w-full max-w-md rounded-3xl p-6 overflow-y-auto max-h-[90vh]"
        style={{ background: 'var(--cream)', border: '1px solid var(--border)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-lg" style={{ color: 'var(--pink-dark)' }}>
            ✏️ 编辑染色码
          </h2>
          <button onClick={onClose} className="text-xl opacity-40 hover:opacity-70">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image */}
          <div>
            <label className="block text-xs font-medium mb-1.5 opacity-60">配色效果图</label>
            <div
              className="relative rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer overflow-hidden"
              style={{ borderColor: 'var(--border)', minHeight: 120 }}
              onClick={() => fileRef.current?.click()}
            >
              {imagePreview ? (
                <div className="relative w-full h-40">
                  <Image src={imagePreview} alt="preview" fill className="object-cover" />
                  {uploading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/70 text-sm">上传中...</div>
                  )}
                  <div className="absolute bottom-2 right-2 rounded-lg px-2 py-1 text-xs text-white" style={{ background: 'rgba(0,0,0,0.5)' }}>
                    点击更换
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 py-6">
                  <span className="text-3xl">📷</span>
                  <span className="text-xs opacity-50">点击上传图片</span>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={handleImageChange} />
            {imageUrl && (
              <button
                type="button"
                onClick={() => { setImageUrl(null); setImagePreview(null) }}
                className="mt-1 text-xs text-red-400 hover:text-red-600"
              >
                移除图片
              </button>
            )}
          </div>

          {/* Outfit name */}
          <div>
            <label className="block text-xs font-medium mb-1.5 opacity-60">服装名称 <span className="text-red-400">*</span></label>
            <input
              type="text"
              value={outfitName}
              onChange={e => setOutfitName(e.target.value)}
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
              style={{ borderColor: 'var(--border)', background: 'var(--background)' }}
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-medium mb-1.5 opacity-60">分类</label>
            <div className="flex gap-2 flex-wrap">
              {FORM_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="rounded-full px-3 py-1 text-xs font-medium transition-all"
                  style={
                    category === cat
                      ? { background: 'var(--pink-dark)', color: '#fff' }
                      : { background: 'var(--background)', color: 'var(--foreground)', border: '1px solid var(--border)' }
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Code */}
          <div>
            <label className="block text-xs font-medium mb-1.5 opacity-60">染色码 <span className="text-red-400">*</span></label>
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              rows={3}
              className="w-full rounded-xl border px-3 py-2 text-sm font-mono outline-none focus:ring-2 resize-none"
              style={{ borderColor: 'var(--border)', background: 'var(--background)' }}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium mb-1.5 opacity-60">备注说明</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={2}
              className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 resize-none"
              style={{ borderColor: 'var(--border)', background: 'var(--background)' }}
            />
          </div>

          {error && <p className="text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full py-2.5 text-sm font-medium border transition-colors"
              style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
            >
              取消
            </button>
            <button
              type="submit"
              disabled={submitting || uploading}
              className="flex-1 rounded-full py-2.5 font-medium text-white text-sm transition-opacity"
              style={{ background: 'var(--pink-dark)', opacity: submitting || uploading ? 0.7 : 1 }}
            >
              {submitting ? '保存中...' : '保存'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
