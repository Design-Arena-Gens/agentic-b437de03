import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Advanced Age Calculator - Calculate Your Age in Multiple Units',
  description: 'Calculate your exact age in years, months, days, hours, minutes, and seconds with our beautiful and advanced age calculator.',
  keywords: 'age calculator, birthday calculator, age in days, age in months, age in seconds',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
