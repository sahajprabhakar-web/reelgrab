import Link from 'next/link'
import { Download } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-surface-border mt-20 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
                <Download size={14} className="text-white" />
              </span>
              <span className="font-display font-bold text-gradient">ReelGrab</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Free Instagram Reels downloader. Download videos as MP4 or extract audio as MP3.
              Personal use only.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Tools</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/" className="hover:text-white transition-colors">Reels Downloader</Link></li>
              <li><Link href="/reels-audio-download" className="hover:text-white transition-colors">Audio / MP3 Downloader</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Legal</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/dmca" className="hover:text-white transition-colors">DMCA / Takedown</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-surface-border text-xs text-slate-600 flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} ReelGrab. All rights reserved.</p>
          <p>
            ⚠️ For personal use only. Respect creators' rights.{' '}
            <Link href="/dmca" className="underline hover:text-slate-400">DMCA policy</Link>.
          </p>
        </div>
      </div>
    </footer>
  )
}
