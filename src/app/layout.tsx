import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '无限暖暖 染色码图书馆',
  description: '收录、分享无限暖暖游戏中的服装染色码',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen" style={{ background: 'var(--background)' }}>
        {children}
      </body>
    </html>
  )
}
