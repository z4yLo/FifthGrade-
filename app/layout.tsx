import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FIFT GRADE — Өдөр бүр өөрийнхөөрөө',
  description: 'FIFT GRADE — Төгссайханы 15 настайгаасаа эхлүүлсэн санаанаас ургасан, 2026 онд эхэлсэн Монгол streetwear брэнд.',
  generator: 'FIFT GRADE',
  openGraph: {
    title: 'FIFT GRADE — Өдөр бүр өөрийнхөөрөө',
    description: 'Өөрийн хэв маяг. Өөрийн хэмнэл. Монголд бүтээгдсэн streetwear.',
    images: ['/images/hero-streetwear.png'],
    locale: 'mn_MN',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="mn">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
