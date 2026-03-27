'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { DyeCode } from '@/app/page'
import EditDyeCodeModal from './EditDyeCodeModal'

type Props = {
  dyeCode: DyeCode
  onUpvote: (id: number) => void
  onDelete: (id: number) => void
  onUpdate: (updated: DyeCode) => void
}

export default function DyeCodeCard({ dyeCode, onUpvote, onDelete, onUpdate }: Props) {
  const [copied, setCopied] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [editing, setEditing] = useState(false)
  const [lightbox, setLightbox] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(dyeCode.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formattedDate = new Date(dyeCode.createdAt).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  return (
    <>
      <div
        className="rounded-2xl overflow-hidden flex flex-col"
        style={{
          background: 'var(--cream)',
          border: '1px solid var(--border)',
          boxShadow: '0 2px 12px rgba(240,160,184,0.1)',
        }}
      >
        {/* Image */}
        {dyeCode.imageUrl ? (
          <div
            className="relative w-full aspect-[4/3] bg-gray-100 cursor-zoom-in"
            onClick={() => setLightbox(true)}
          >
            <Image src={dyeCode.imageUrl} alt={dyeCode.outfitName} fill className="object-cover" />
          </div>
        ) : (
          <div
            className="flex items-center justify-center aspect-[4/3] text-4xl cursor-pointer hover:opacity-80 transition-opacity"
            style={{ background: 'var(--border)' }}
            onClick={() => setEditing(true)}
            title="点击添加图片"
          >
            📷
          </div>
        )}

        {/* Content */}
        <div className="p-3 flex flex-col gap-2 flex-1">
          {/* Header row */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm leading-tight truncate">{dyeCode.outfitName}</h3>
              <span
                className="inline-block text-xs px-2 py-0.5 rounded-full mt-1"
                style={{ background: 'var(--pink)', color: 'var(--pink-dark)' }}
              >
                {dyeCode.category}
              </span>
            </div>
            <button
              onClick={() => onUpvote(dyeCode.id)}
              className="flex items-center gap-1 text-xs opacity-60 hover:opacity-100 transition-opacity shrink-0"
            >
              <span>♥</span>
              <span>{dyeCode.upvotes}</span>
            </button>
          </div>

          {/* Description */}
          {dyeCode.description && (
            <p className="text-xs opacity-60 leading-relaxed line-clamp-2">{dyeCode.description}</p>
          )}

          {/* Code block */}
          <div
            className="rounded-lg p-2 flex items-center justify-between gap-2 mt-auto"
            style={{ background: 'rgba(240,160,184,0.12)' }}
          >
            <code className="text-xs font-mono break-all leading-relaxed flex-1 opacity-80">
              {dyeCode.code}
            </code>
            <button
              onClick={handleCopy}
              className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-white transition-all"
              style={{ background: copied ? '#7cb87c' : 'var(--pink-dark)' }}
            >
              {copied ? '已复制' : '复制'}
            </button>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-xs opacity-40">
            <span>{formattedDate}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setEditing(true)}
                className="hover:opacity-100 transition-opacity"
              >
                编辑
              </button>
              <span>·</span>
              {confirmDelete ? (
                <div className="flex items-center gap-1">
                  <button onClick={() => onDelete(dyeCode.id)} className="text-red-500 hover:text-red-700">
                    确认
                  </button>
                  <span>|</span>
                  <button onClick={() => setConfirmDelete(false)}>取消</button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="hover:opacity-80 hover:text-red-400 transition-colors"
                >
                  删除
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {editing && (
        <EditDyeCodeModal
          dyeCode={dyeCode}
          onClose={() => setEditing(false)}
          onSaved={updated => { onUpdate(updated); setEditing(false) }}
        />
      )}

      {lightbox && dyeCode.imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)' }}
          onClick={() => setLightbox(false)}
          onKeyDown={e => e.key === 'Escape' && setLightbox(false)}
        >
          <div className="relative max-w-3xl max-h-[90vh] w-full h-full" onClick={e => e.stopPropagation()}>
            <Image
              src={dyeCode.imageUrl}
              alt={dyeCode.outfitName}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 80vw"
            />
          </div>
          <button
            className="absolute top-4 right-4 text-white text-3xl leading-none opacity-70 hover:opacity-100"
            onClick={() => setLightbox(false)}
          >
            ×
          </button>
        </div>
      )}
    </>
  )
}
