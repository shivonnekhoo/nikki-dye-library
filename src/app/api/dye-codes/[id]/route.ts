import { prisma } from '@/lib/prisma'
import type { NextRequest } from 'next/server'

type Params = { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params
  const dyeCode = await prisma.dyeCode.findUnique({ where: { id: Number(id) } })
  if (!dyeCode) return Response.json({ error: 'Not found' }, { status: 404 })
  return Response.json(dyeCode)
}

export async function PUT(request: NextRequest, { params }: Params) {
  const { id } = await params
  const body = await request.json()
  const { outfitName, code, category, description, imageUrl } = body

  if (!outfitName?.trim() || !code?.trim()) {
    return Response.json({ error: '服装名称和染色码为必填项' }, { status: 400 })
  }

  const dyeCode = await prisma.dyeCode.update({
    where: { id: Number(id) },
    data: {
      outfitName: outfitName.trim(),
      code: code.trim(),
      category: category?.trim() || '其他',
      description: description?.trim() || null,
      imageUrl: imageUrl ?? undefined,
    },
  })

  return Response.json(dyeCode)
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const { id } = await params
  await prisma.dyeCode.delete({ where: { id: Number(id) } })
  return Response.json({ success: true })
}

export async function PATCH(_req: NextRequest, { params }: Params) {
  const { id } = await params
  const dyeCode = await prisma.dyeCode.update({
    where: { id: Number(id) },
    data: { upvotes: { increment: 1 } },
  })
  return Response.json(dyeCode)
}
