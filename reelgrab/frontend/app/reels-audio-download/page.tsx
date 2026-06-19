import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import DownloaderTool from '@/components/DownloaderTool'
import FAQ from '@/components/FAQ'
import AdSlot from '@/components/AdSlot'
import { Music, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Instagram Reel Audio Downloader — Extract MP3 Free',
  description:
    'Extract and download the audio track from any Instagram Reel as MP3. Free, fast, no login needed. Best Instagram audio downloader.',
  alternates: { canonical: 'https://reelgrab.com/reels-audio-download' },
  keywords: ['instagram reel audio download', 'instagram reels audio download', 'download instagram audio', 'instagram reel mp3', 'instagram music download'],
}

const faq = [
  { q: 'How do I download audio from an Instagram Reel?', a: 'Paste the Reel URL into the box above, select "Audio MP3", and click Extract Audio. The MP3 file will be ready to download.' },
  { q: 'What audio format does it download?', a: 'The audio is extracted and saved as an MP3 file, compatible with all phones, computers, and music players.' },
  { q: 'Can I download the music/song from an Instagram Reel?', a: 'Yes. The tool extracts whatever audio is in the Reel — background music, voiceover, or any sound. Note: downloaded audio is for personal use only.' },
  { q: 'Is the audio quality good?', a: 'Yes. We extract the audio at the highest quality available from Instagram\'s original file.' },
  { q: 'Does it work for all Reels?', a: 'It works for any publicly visible Instagram Reel. It does not work for private accounts.' },
]

export default function AudioPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden pt-20 pb-16 px-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative max-w-2xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-xs text-accent font-medium mb-5">
              <Music size={12} /> Audio extraction · MP3 · Free
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Instagram Reel{' '}
              <span className="bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent">
                Audio Downloader
              </span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Extract the audio track from any Instagram Reel and save it as an MP3 file.
              Free, fast, no account needed.
            </p>
          </div>
          <DownloaderTool defaultMode="audio" />
        </section>

        <div className="max-w-4xl mx-auto px-4 mb-12">
          <AdSlot slot="1111111111" format="horizontal" className="w-full" />
        </div>

        <section className="max-w-4xl mx-auto px-4 mb-16">
          <h2 className="text-2xl font-display font-bold text-white text-center mb-8">How to Extract Audio from Instagram Reels</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { n: '01', title: 'Copy Reel URL', desc: 'Open Instagram, find the Reel, tap Share → Copy Link.' },
              { n: '02', title: 'Select Audio MP3', desc: 'Paste the link above, make sure "Audio MP3" mode is selected.' },
              { n: '03', title: 'Download MP3', desc: 'Click Extract Audio and download your MP3 file.' },
            ].map(s => (
              <div key={s.n} className="bg-surface-card border border-surface-border rounded-xl p-5">
                <div className="text-3xl font-display font-bold bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent mb-3">{s.n}</div>
                <h3 className="font-semibold text-white mb-1">{s.title}</h3>
                <p className="text-sm text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="max-w-2xl mx-auto px-4 mb-12">
          <AdSlot slot="2222222222" format="rectangle" className="w-full" />
        </div>

        <div className="px-4">
          <FAQ items={faq} title="Instagram Audio Download FAQ" />
        </div>
      </main>
      <Footer />
    </>
  )
}
