import type { Metadata } from 'next'
import { MockSessionProvider } from '@/components/providers/MockSessionProvider'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fitting - 虚拟试穿平台',
  description: '通过上传照片生成个人数字模型，查看服装试穿效果',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>
        <MockSessionProvider>{children}</MockSessionProvider>
      </body>
    </html>
  )
}
