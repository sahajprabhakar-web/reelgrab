'use client'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  q: string
  a: string
}

interface FAQProps {
  items: FAQItem[]
  title?: string
}

export default function FAQ({ items, title = 'Frequently Asked Questions' }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0)

  // FAQ Schema for Google rich results
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <section className="max-w-2xl mx-auto mt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <h2 className="text-2xl font-display font-bold text-white mb-6 text-center">{title}</h2>
      <div className="flex flex-col gap-2">
        {items.map((item, i) => (
          <div key={i} className="bg-surface-card border border-surface-border rounded-xl overflow-hidden">
            <button
              className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span className="text-sm font-medium text-slate-200">{item.q}</span>
              <ChevronDown
                size={16}
                className={`text-slate-400 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`}
              />
            </button>
            {open === i && (
              <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed animate-fade-in">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
