'use client'
import { useEffect, useRef } from 'react'

interface AdSlotProps {
  slot: string          // AdSense ad slot ID
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical'
  className?: string
  label?: string        // e.g. "Advertisement"
}

/**
 * AdSlot — Google AdSense ready component.
 *
 * SETUP:
 * 1. Add your AdSense script to app/layout.tsx (commented out — see that file)
 * 2. Replace "ca-pub-XXXXXXXXXX" with your publisher ID
 * 3. Set the `slot` prop to your ad unit slot ID
 * 4. Set NEXT_PUBLIC_ADSENSE_ENABLED=true in .env.local to activate
 */
export default function AdSlot({ slot, format = 'auto', className = '', label = 'Advertisement' }: AdSlotProps) {
  const ref = useRef<HTMLModElement>(null)
  const enabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true'

  useEffect(() => {
    if (!enabled) return
    try {
      // @ts-ignore
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {}
  }, [enabled])

  if (!enabled) {
    // Dev placeholder — shows where ads will go
    return (
      <div className={`ad-slot text-xs ${className}`}>
        <span>{label} (AdSense slot: {slot})</span>
      </div>
    )
  }

  return (
    <div className={className}>
      <p className="text-xs text-slate-600 text-center mb-1">{label}</p>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXX"   // ← replace
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
