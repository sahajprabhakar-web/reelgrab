import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = { title: 'Terms of Service | ReelGrab', description: 'Terms of service for ReelGrab.' }

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-display text-3xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-slate-500 text-sm mb-8">Last updated: January 2024</p>
        <div className="prose prose-invert prose-slate max-w-none text-slate-400 leading-relaxed space-y-4 text-sm">
          <p>By using ReelGrab, you agree to these terms.</p>
          <h2 className="text-white text-lg font-semibold mt-6">Permitted Use</h2>
          <p>ReelGrab may only be used to download publicly available Instagram content for personal, non-commercial use. You must not use this tool to infringe copyright, violate Instagram's Terms of Service, or for any unlawful purpose.</p>
          <h2 className="text-white text-lg font-semibold mt-6">No Warranty</h2>
          <p>ReelGrab is provided "as is". We make no guarantees about uptime, accuracy, or availability. Instagram may change its platform at any time, which can cause this tool to stop working.</p>
          <h2 className="text-white text-lg font-semibold mt-6">Limitation of Liability</h2>
          <p>We are not liable for any damages arising from your use of this tool or any downloaded content.</p>
          <h2 className="text-white text-lg font-semibold mt-6">Changes</h2>
          <p>We reserve the right to modify these terms at any time. Continued use constitutes acceptance.</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
