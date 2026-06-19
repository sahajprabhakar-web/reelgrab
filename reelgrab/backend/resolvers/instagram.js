/**
 * Instagram resolver
 * ──────────────────
 * Strategy: hit Instagram's public oEmbed endpoint for metadata,
 * then fetch the media page and scrape the og:video / og:audio tags.
 *
 * NOTE: Instagram frequently changes its internal structure.
 * This module is the ONE place you need to update when endpoints break.
 * Swap in a paid resolver service (RapidAPI "Instagram downloader" etc.)
 * by simply replacing resolveReel / resolveAudio with API calls.
 */

import axios from 'axios'
import * as cheerio from 'cheerio'

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
  'AppleWebKit/537.36 (KHTML, like Gecko) ' +
  'Chrome/124.0.0.0 Safari/537.36'

const http = axios.create({
  timeout: 15_000,
  headers: {
    'User-Agent': UA,
    Accept: 'text/html,application/xhtml+xml,*/*',
    'Accept-Language': 'en-US,en;q=0.9',
  },
})

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Normalise any IG reel / post URL to its canonical short form */
function canonicalise(raw) {
  const u = new URL(raw)
  // strip query params + trailing slash
  return `https://www.instagram.com${u.pathname.replace(/\/$/, '')}/`
}

/** Extract the shortcode from a URL */
function shortcode(url) {
  const m = url.match(/\/(reel|p|tv)\/([A-Za-z0-9_-]+)/)
  return m ? m[2] : null
}

/** Build a safe filename */
function makeFilename(code, ext) {
  return `reelgrab_${code}.${ext}`
}

// ── oEmbed metadata ───────────────────────────────────────────────────────────
async function fetchOembed(url) {
  try {
    const { data } = await http.get(
      `https://www.instagram.com/api/v1/oembed/?url=${encodeURIComponent(url)}&hidecaption=0`
    )
    return {
      thumbnail: data.thumbnail_url || null,
      caption: data.title || '',
      author: data.author_name || '',
    }
  } catch {
    return { thumbnail: null, caption: '', author: '' }
  }
}

// ── HTML scraping (public page) ───────────────────────────────────────────────
async function scrapeMediaLinks(url) {
  const { data: html } = await http.get(url)
  const $ = cheerio.load(html)

  const videoUrl =
    $('meta[property="og:video"]').attr('content') ||
    $('meta[property="og:video:secure_url"]').attr('content') ||
    null

  const imageUrl =
    $('meta[property="og:image"]').attr('content') || null

  return { videoUrl, imageUrl }
}

// ── Public resolvers ──────────────────────────────────────────────────────────

export async function resolveReel(rawUrl) {
  const url = canonicalise(rawUrl)
  const code = shortcode(url)
  if (!code) throw new Error('Invalid Instagram URL — cannot extract shortcode.')

  const [meta, media] = await Promise.all([fetchOembed(url), scrapeMediaLinks(url)])

  if (!media.videoUrl) {
    throw new Error(
      'Could not extract video link. ' +
      'Instagram may have updated its page structure. ' +
      'Consider switching to a paid resolver API.'
    )
  }

  return {
    filename: makeFilename(code, 'mp4'),
    thumbnail: meta.thumbnail || media.imageUrl,
    caption: meta.caption,
    author: meta.author,
    links: [
      {
        label: 'Download MP4 (HD)',
        url: media.videoUrl,
        quality: 'HD',
        ext: 'mp4',
      },
    ],
  }
}

export async function resolveAudio(rawUrl) {
  // Phase 1: get the video first, then we'll serve the audio stream
  // via a server-side ffmpeg pipe (or a client-side approach).
  // For now we return the video URL with an "audio" flag so the
  // frontend can use ffmpeg.wasm or a server /api/audio-extract route.
  const base = await resolveReel(rawUrl)
  const code = shortcode(canonicalise(rawUrl))

  return {
    ...base,
    filename: makeFilename(code, 'mp3'),
    links: base.links.map(l => ({
      ...l,
      label: 'Download Audio (MP3)',
      ext: 'mp3',
      // server will pipe through ffmpeg — see /api/audio-extract
      url: `/api/audio-extract?src=${encodeURIComponent(l.url)}`,
    })),
  }
}
