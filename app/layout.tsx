import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '1st Aid Healthcare - Professional First Aid Training Singapore',
  description: 'Accredited first aid and healthcare training center in Singapore. MOM, SRFAC approved courses. SkillsFuture eligible. Call 8822 1128.',
  keywords: 'first aid training singapore, CPR course, AED training, occupational first aid, healthcare training, SkillsFuture',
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
