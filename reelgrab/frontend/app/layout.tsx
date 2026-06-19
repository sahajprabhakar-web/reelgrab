import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'ReelGrab — Free Instagram Reels & Audio Downloader',
    template: '%s | ReelGrab',
  },
  description:
    'Download Instagram Reels as MP4 or extract audio as MP3 — free, fast, no watermark. Works on PC, iPhone & Android.',
  keywords: [
    'instagram reels downloader',
    'download instagram reels',
    'instagram reel audio download',
    'instagram mp3 downloader',
    'reels download no watermark',
    'instagram video downloader',
  ],
  metadataBase: new URL('https://reelgrab.com'),
  openGraph: {
    type: 'website',
    siteName: 'ReelGrab',
    title: 'ReelGrab — Free Instagram Reels & Audio Downloader',
    description: 'Download Instagram Reels as MP4 or extract audio as MP3 — free, fast, no watermark.',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* AdSense — replace ca-pub-XXXXXXXXXX with your publisher ID */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossOrigin="anonymous" /> */}
      </head>
      <body>{children}</body>
    </html>
  )
}
