import { PrismaClient } from '../src/generated/prisma/client'
import { PrismaLibSql } from '@prisma/adapter-libsql'
import path from 'path'

const dbPath = path.join(process.cwd(), 'dev.db')
const adapter = new PrismaLibSql({ url: `file:${dbPath}` })
const prisma = new PrismaClient({ adapter })

const entries = [
  { code: '1mPiSKIC21K#', name: '暖暖配色 #01' },
  { code: '1mPiUMoPWRY#', name: '暖暖配色 #02' },
  { code: '1mPiOlGwWBw#', name: '暖暖配色 #03' },
  { code: '1mPD63i6vU8#', name: '暖暖配色 #04' },
  { code: '1mPnV4hOg74#', name: '暖暖配色 #05' },
  { code: '1mPSZghD5RG#', name: '暖暖配色 #06' },
  { code: '1TOQl2LBtCOGd1d#', name: '暖暖配色 #07' },
  { code: '1TOQlbqGiCmFNyc#', name: '暖暖配色 #08' },
  { code: '1TOQltYku1Wh74T#', name: '暖暖配色 #09' },
  { code: '1mPSHspjYOk#', name: '暖暖配色 #10' },
  { code: '1mPediTIz14#', name: '暖暖配色 #11' },
  { code: '1mPBIV81WjO#', name: '暖暖配色 #12' },
  { code: '1mPeuepUw9T#', name: '暖暖配色 #13' },
  { code: '1m57E5nM0iG#', name: '暖暖配色 #14' },
  { code: '1m5RlA7hFJM#', name: '暖暖配色 #15' },
  { code: '1m5TrErJ313#', name: '暖暖配色 #16' },
  { code: '1m5XO4yHmQ2#', name: '暖暖配色 #17' },
  { code: '1m5srCPisXH#', name: '暖暖配色 #18' },
  // Row 20: two entries (Left and Right)
  { code: '1m5hQxV5DWf#', name: '暖暖配色 #19 (左)' },
  { code: '1m5hAOEqKHl#', name: '暖暖配色 #19 (右)' },
  { code: '1m54QRunQeM#', name: '暖暖配色 #20' },
  { code: '1m5KRgInFbD#', name: '暖暖配色 #21' },
]

async function main() {
  // Clear existing data
  await prisma.dyeCode.deleteMany()
  console.log('Cleared existing entries')

  for (const entry of entries) {
    await prisma.dyeCode.create({
      data: {
        outfitName: entry.name,
        code: entry.code,
        category: '其他',
      },
    })
  }

  console.log(`Seeded ${entries.length} dye codes`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
