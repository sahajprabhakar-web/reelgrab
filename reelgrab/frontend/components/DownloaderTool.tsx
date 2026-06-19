'use client'
import { useState, useRef, useCallback } from 'react'
import { Link2, Download, Music, Video, AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react'
import Image from 'next/image'

type Mode = 'video' | 'audio'

interface DownloadLink {
  label: string
  url: string
  quality: string
  ext: string
}

interface Result {
  ok: boolean
  type: string
  filename: string
  thumbnail: string | null
  caption: string
  links: DownloadLink[]
  message?: string
}

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

interface DownloaderToolProps {
  defaultMode?: Mode
}

export default function DownloaderTool({ defaultMode = 'video' }: DownloaderToolProps) {
  const [url, setUrl]       = useState('')
  const [mode, setMode]     = useState<Mode>(defaultMode)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError]   = useState<string | null>(null)
  const inputRef            = useRef<HTMLInputElement>(null)

  const reset = () => { setResult(null); setError(null); setUrl('') }

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (text.includes('instagram.com')) setUrl(text.trim())
    } catch {}
    inputRef.current?.focus()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch(`${API}/api/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim(), type: mode }),
      })
      const data: Result = await res.json()

      if (!res.ok || !data.ok) {
        setError(data.message || 'Something went wrong. Please try again.')
      } else {
        setResult(data)
      }
    } catch {
      setError('Network error — make sure the API server is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Mode toggle */}
      <div className="flex bg-surface-card border border-surface-border rounded-xl p-1 mb-4 gap-1">
        <button
          onClick={() => setMode('video')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
            mode === 'video'
              ? 'bg-brand-500 text-white shadow-glow'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Video size={16} />
          Video MP4
        </button>
        <button
          onClick={() => setMode('audio')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
            mode === 'audio'
              ? 'bg-accent text-white shadow-glow-accent'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Music size={16} />
          Audio MP3
        </button>
      </div>

      {/* URL input form */}
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 bg-surface-card border border-surface-border rounded-xl p-2 focus-within:border-brand-400 transition-colors">
          <Link2 size={18} className="text-slate-500 ml-2 shrink-0" />
          <input
            ref={inputRef}
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="Paste Instagram Reel link here…"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 outline-none min-w-0 py-2"
            autoComplete="off"
            spellCheck={false}
          />
          {url && (
            <button type="button" onClick={reset} className="p-1 text-slate-500 hover:text-white">
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={handlePaste}
            className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-white border border-surface-border rounded-lg transition-colors"
          >
            Paste
          </button>
        </div>
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className={`mt-3 w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
            mode === 'audio'
              ? 'bg-accent hover:bg-violet-500 disabled:bg-violet-900 text-white'
              : 'bg-brand-500 hover:bg-brand-600 disabled:bg-brand-900 text-white'
          } disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {loading ? (
            <><Loader2 size={18} className="animate-spin" /> Fetching…</>
          ) : (
            <><Download size={18} /> {mode === 'audio' ? 'Extract Audio' : 'Download Reel'}</>
          )}
        </button>
      </form>

      {/* Error state */}
      {error && (
        <div className="mt-4 flex items-start gap-3 p-4 bg-red-900/20 border border-red-800/40 rounded-xl animate-fade-in">
          <AlertCircle size={18} className="text-red-400 mt-0.5 shrink-0" />
          <p className="text-sm text-red-300">{error}</p>
        </div>
      )}

      {/* Success result */}
      {result && (
        <div className="mt-4 bg-surface-card border border-surface-border rounded-xl overflow-hidden animate-slide-up">
          {/* Thumbnail */}
          {result.thumbnail && (
            <div className="relative w-full aspect-video bg-surface">
              <Image
                src={result.thumbnail}
                alt="Reel thumbnail"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-card/80 to-transparent" />
            </div>
          )}

          <div className="p-4">
            {/* Caption */}
            {result.caption && (
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">{result.caption}</p>
            )}

            {/* Download links */}
            <div className="flex flex-col gap-2">
              {result.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  download={result.filename}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                    mode === 'audio'
                      ? 'bg-accent/10 border border-accent/30 hover:bg-accent/20 text-accent'
                      : 'bg-brand-500/10 border border-brand-500/30 hover:bg-brand-500/20 text-brand-400'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {mode === 'audio' ? <Music size={16} /> : <Video size={16} />}
                    {link.label}
                  </span>
                  <span className="flex items-center gap-1 text-xs opacity-70">
                    <Download size={13} />
                    .{link.ext}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
              <CheckCircle2 size={12} className="text-green-500" />
              Personal use only — respect creator rights
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
