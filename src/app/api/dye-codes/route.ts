import { prisma } from '@/lib/prisma'
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') ?? ''
  const category = searchParams.get('category') ?? ''

  const dyeCodes = await prisma.dyeCode.findMany({
    where: {
      AND: [
        search
          ? {
              OR: [
                { outfitName: { contains: search } },
                { code: { contains: search } },
                { description: { contains: search } },
              ],
            }
          : {},
        category ? { category } : {},
      ],
    },
    orderBy: { createdAt: 'desc' },
  })

  return Response.json(dyeCodes)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { outfitName, code, category, description, imageUrl } = body

  if (!outfitName?.trim() || !code?.trim()) {
    return Response.json({ error: '服装名称和染色码为必填项' }, { status: 400 })
  }

  const dyeCode = await prisma.dyeCode.create({
    data: {
      outfitName: outfitName.trim(),
      code: code.trim(),
      category: category?.trim() || '其他',
      description: description?.trim() || null,
      imageUrl: imageUrl || null,
    },
  })

  return Response.json(dyeCode, { status: 201 })
}
