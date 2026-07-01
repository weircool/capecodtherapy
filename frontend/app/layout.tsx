import './globals.css'

import type {Metadata} from 'next'
import {Allura} from 'next/font/google'

export const metadata: Metadata = {
  title: 'Erin Aylmer, MFT',
  description: 'Erin Aylmer, MFT',
}

const allura = Allura({
  variable: '--font-allura',
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${allura.variable}`}>
      <body className="bg-beige text-green">{children}</body>
    </html>
  )
}
