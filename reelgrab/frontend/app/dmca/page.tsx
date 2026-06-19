import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'DMCA & Takedown Policy | ReelGrab',
  description: 'ReelGrab DMCA policy and content takedown request information.',
}

export default function DMCAPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-display text-3xl font-bold text-white mb-2">DMCA & Takedown Policy</h1>
        <p className="text-slate-500 text-sm mb-8">Last updated: January 2024</p>
        <div className="prose prose-invert prose-slate max-w-none text-slate-400 leading-relaxed space-y-4 text-sm">
          <p>ReelGrab is a tool that allows users to download publicly available Instagram content for personal use. We respect intellectual property rights and comply with the Digital Millennium Copyright Act (DMCA).</p>
          <h2 className="text-white text-lg font-semibold mt-6">Personal Use Only</h2>
          <p>This tool is intended solely for personal, non-commercial use. Users are responsible for ensuring their use of downloaded content complies with applicable copyright laws and Instagram's Terms of Service.</p>
          <h2 className="text-white text-lg font-semibold mt-6">Takedown Requests</h2>
          <p>If you are a copyright owner and believe that content accessible through our tool infringes your copyright, please send a written notice to our designated DMCA agent at: <a href="mailto:dmca@reelgrab.com" className="text-brand-400">dmca@reelgrab.com</a></p>
          <p>Your notice must include: (1) identification of the copyrighted work, (2) identification of the infringing material, (3) your contact information, (4) a statement of good faith belief, and (5) a statement of accuracy under penalty of perjury.</p>
          <h2 className="text-white text-lg font-semibold mt-6">No Caching</h2>
          <p>ReelGrab does not store or cache any media files on our servers. All downloads occur directly between the user's browser and Instagram's servers.</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
