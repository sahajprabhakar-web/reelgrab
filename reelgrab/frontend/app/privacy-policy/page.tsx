import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = { title: 'Privacy Policy | ReelGrab', description: 'Privacy policy for ReelGrab.' }

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-display text-3xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-slate-500 text-sm mb-8">Last updated: January 2024</p>
        <div className="prose prose-invert prose-slate max-w-none text-slate-400 leading-relaxed space-y-4 text-sm">
          <p>ReelGrab ("we", "us") is committed to protecting your privacy. This policy explains what data we collect and how we use it.</p>
          <h2 className="text-white text-lg font-semibold mt-6">Data We Collect</h2>
          <p>We collect anonymous usage analytics (page views, country, device type) via Google Analytics. We do not collect or store Instagram URLs, downloaded media, or personal information.</p>
          <h2 className="text-white text-lg font-semibold mt-6">Cookies</h2>
          <p>We use cookies for analytics and advertising (Google AdSense). You can opt out via your browser settings or the AdSense opt-out page.</p>
          <h2 className="text-white text-lg font-semibold mt-6">Third Parties</h2>
          <p>We may display advertisements served by Google AdSense. Google may use cookies to serve ads based on your interests. See Google's privacy policy for details.</p>
          <h2 className="text-white text-lg font-semibold mt-6">Contact</h2>
          <p>Questions? Email us at <a href="mailto:privacy@reelgrab.com" className="text-brand-400">privacy@reelgrab.com</a></p>
        </div>
      </main>
      <Footer />
    </>
  )
}
