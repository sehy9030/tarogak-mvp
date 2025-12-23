import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '타로각 - AI 타로 리딩',
  description: '고민 입력하면 AI가 타로 카드 뽑아서 맞춤 해석해주는 서비스',
  keywords: ['타로', '타로카드', 'AI', '타로리딩', '고민상담'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}