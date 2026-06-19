'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Download } from 'lucide-react'

const links = [
  { href: '/',                    label: 'Reels Downloader' },
  { href: '/reels-audio-download', label: 'Audio / MP3' },
  { href: '/how-to-download-instagram-reels', label: 'How To' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 card-glass border-b border-surface-border">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-display font-700 text-lg">
          <span className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
            <Download size={16} className="text-white" />
          </span>
          <span className="text-gradient">ReelGrab</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-surface-card transition-all"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-surface-card"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-surface-card border-t border-surface-border px-4 pb-4">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm text-slate-300 hover:text-white border-b border-surface-border last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
