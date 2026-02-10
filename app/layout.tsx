import React from "react"
import type { Metadata } from 'next'
import { Noto_Sans_TC } from 'next/font/google'

import './globals.css'

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-tc',
})

export const metadata: Metadata = {
  title: '財務韌性自我檢測',
  description: '用 10 題快速了解你現在的財務韌性狀態，不需輸入金額或個人資料。',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-Hant">
      <body className={`${notoSansTC.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
