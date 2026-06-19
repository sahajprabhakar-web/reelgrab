import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import DownloaderTool from '@/components/DownloaderTool'
import FAQ from '@/components/FAQ'
import AdSlot from '@/components/AdSlot'
import { Shield, Zap, Smartphone, Download } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Instagram Reels Downloader — Download Reels MP4 Free',
  description:
    'Download Instagram Reels as MP4 instantly — HD quality, no watermark, no login required. Works on PC, iPhone & Android.',
  alternates: { canonical: 'https://reelgrab.com/' },
}

const features = [
  { icon: Zap,        title: 'Lightning Fast',    desc: 'Resolve and download in seconds, no waiting.' },
  { icon: Shield,     title: 'No Login Required', desc: 'Works on any public Instagram reel — no account needed.' },
  { icon: Download,   title: 'HD Quality',        desc: 'Get the original HD video, no quality loss.' },
  { icon: Smartphone, title: 'All Devices',       desc: 'Works on PC, iPhone, Android, and any browser.' },
]

const steps = [
  { n: '01', title: 'Copy the link',  desc: 'Open Instagram, find the Reel, tap Share → Copy Link.' },
  { n: '02', title: 'Paste & click',  desc: 'Paste the link in the box above, hit Download Reel.' },
  { n: '03', title: 'Save to device', desc: 'Click the download button and save the MP4 to your device.' },
]

const faq = [
  { q: 'How do I download Instagram Reels?', a: 'Copy the Reel URL from Instagram, paste it into the tool above, and click "Download Reel". The video will be available as an MP4 file.' },
  { q: 'Is ReelGrab free to use?', a: 'Yes, ReelGrab is completely free. No sign-up, no subscription, no hidden fees.' },
  { q: 'Can I download Reels without a watermark?', a: 'Yes. We fetch the original video file from Instagram — there is no ReelGrab watermark added.' },
  { q: 'Does it work on iPhone / iOS?', a: 'Yes. Open the Reel in Instagram, tap the three-dot menu → Copy Link, then paste it here. The video downloads directly to your Files app.' },
  { q: 'Is it legal to download Instagram Reels?', a: "Downloading Instagram content is against Instagram's Terms of Use. This tool is intended for personal use only. Always respect the original creator's rights." },
  { q: 'Can I download private Instagram Reels?', a: 'No. ReelGrab only works with publicly available content. We do not support downloading private account content.' },
]

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden pt-20 pb-16 px-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative max-w-2xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full text-xs text-brand-400 font-medium mb-5">
              <Zap size={12} /> Free · No watermark · HD quality
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Instagram Reels <span className="text-gradient">Downloader</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Download any Instagram Reel as MP4 in HD — or extract the audio as MP3.
              Free, fast, no login required.
            </p>
          </div>
          <DownloaderTool defaultMode="video" />
        </section>

        <div className="max-w-4xl mx-auto px-4 mb-12">
          <AdSlot slot="1234567890" format="horizontal" className="w-full" />
        </div>

        <section className="max-w-4xl mx-auto px-4 mb-16">
          <h2 className="text-2xl font-display font-bold text-white text-center mb-8">How to Download Instagram Reels</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map(s => (
              <div key={s.n} className="bg-surface-card border border-surface-border rounded-xl p-5">
                <div className="text-3xl font-display font-bold text-gradient mb-3">{s.n}</div>
                <h3 className="font-semibold text-white mb-1">{s.title}</h3>
                <p className="text-sm text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map(f => (
              <div key={f.title} className="bg-surface-card border border-surface-border rounded-xl p-4 text-center">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mx-auto mb-3">
                  <f.icon size={18} className="text-brand-400" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{f.title}</h3>
                <p className="text-xs text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="max-w-2xl mx-auto px-4 mb-12">
          <AdSlot slot="0987654321" format="rectangle" className="w-full" />
        </div>

        <div className="px-4">
          <FAQ items={faq} />
        </div>
      </main>
      <Footer />
    </>
  )
}
