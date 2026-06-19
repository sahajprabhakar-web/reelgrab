import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AdSlot from '@/components/AdSlot'

export const metadata: Metadata = {
  title: 'How to Download Instagram Reels — Complete Guide 2024',
  description: 'Step-by-step guide to download Instagram Reels on any device — iPhone, Android, PC. Save as MP4 or extract audio as MP3.',
  alternates: { canonical: 'https://reelgrab.com/how-to-download-instagram-reels' },
}

export default function HowToPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-display text-4xl font-bold text-white mb-4">
          How to Download Instagram Reels (Any Device)
        </h1>
        <p className="text-slate-400 mb-8 text-lg">Complete step-by-step guide for iPhone, Android, and PC — updated 2024.</p>

        <AdSlot slot="3333333333" format="horizontal" className="mb-10 w-full" />

        <article className="prose prose-invert prose-slate max-w-none">
          <h2>Method 1: Using ReelGrab (Fastest)</h2>
          <ol>
            <li>Open Instagram and find the Reel you want to download.</li>
            <li>Tap the <strong>three-dot menu (⋯)</strong> on the Reel and select <strong>Copy Link</strong>.</li>
            <li>Go to <Link href="/" className="text-brand-400 hover:underline">ReelGrab.com</Link>.</li>
            <li>Paste the URL into the input box.</li>
            <li>Click <strong>Download Reel</strong> and save the MP4 file.</li>
          </ol>

          <h2>How to Download Reels on iPhone</h2>
          <p>On iPhone, after clicking the download link:</p>
          <ol>
            <li>Long-press the download button.</li>
            <li>Select <strong>Download Linked File</strong>.</li>
            <li>The file saves to your <strong>Files app → Downloads</strong> folder.</li>
            <li>To move to Camera Roll: open Files → tap the video → Share → Save Video.</li>
          </ol>

          <h2>How to Download Reels on Android</h2>
          <ol>
            <li>Paste the link in ReelGrab and tap Download.</li>
            <li>Your browser will download the MP4 to your <strong>Downloads</strong> folder.</li>
            <li>Open your Gallery app — the video should appear automatically.</li>
          </ol>

          <h2>How to Download Reels on PC</h2>
          <ol>
            <li>Copy the Reel link on your phone or in the browser.</li>
            <li>Open ReelGrab on your PC and paste the URL.</li>
            <li>Click Download — the MP4 saves to your Downloads folder.</li>
          </ol>

          <h2>How to Extract Audio (MP3) from a Reel</h2>
          <p>
            Want just the music or sound from a Reel? Use the{' '}
            <Link href="/reels-audio-download" className="text-accent hover:underline">
              Instagram Reel Audio Downloader
            </Link>
            . Select <strong>Audio MP3</strong> mode before downloading.
          </p>
        </article>

        <AdSlot slot="4444444444" format="rectangle" className="mt-10 w-full" />

        <div className="mt-10 p-5 bg-surface-card border border-surface-border rounded-xl">
          <p className="text-xs text-slate-500">
            ⚠️ Downloading Instagram content is against Instagram's Terms of Use. Use this tool for personal use only and always respect creator rights.{' '}
            <Link href="/dmca" className="underline hover:text-slate-300">DMCA policy</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
