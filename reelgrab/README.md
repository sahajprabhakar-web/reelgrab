# ReelGrab — Instagram Reels & Audio Downloader

Modern full-stack Instagram Reels downloader.
**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Fastify · Node.js

---

## Project Structure

```
reelgrab/
├── frontend/          # Next.js 14 app (TypeScript + Tailwind)
│   ├── app/           # App Router pages
│   │   ├── page.tsx                          # / → Reels downloader
│   │   ├── reels-audio-download/page.tsx     # /reels-audio-download
│   │   ├── how-to-download-instagram-reels/  # Blog / SEO content
│   │   ├── dmca / privacy-policy / terms/    # Legal pages
│   │   ├── sitemap.ts                        # Auto-generated XML sitemap
│   │   └── robots.ts                         # robots.txt
│   ├── components/
│   │   ├── DownloaderTool.tsx   # Core tool UI (video + audio modes)
│   │   ├── AdSlot.tsx           # AdSense-ready ad component
│   │   ├── FAQ.tsx              # FAQ with JSON-LD schema
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── .env.local
│
└── backend/           # Fastify API (Node.js ESM)
    ├── server.js          # Entry point, routes, rate limiting
    ├── resolvers/
    │   └── instagram.js   # Media resolver (swap for paid API here)
    └── .env
```

---

## Quick Start

### 1. Backend
```bash
cd backend
npm install
npm run dev       # starts on http://localhost:4000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev       # starts on http://localhost:3000
```

---

## AdSense Setup (when approved)

1. In `frontend/app/layout.tsx`, uncomment the AdSense `<script>` tag and replace `ca-pub-XXXXXXXXXX`.
2. In `frontend/.env.local`, set `NEXT_PUBLIC_ADSENSE_ENABLED=true`.
3. In `frontend/components/AdSlot.tsx`, replace `ca-pub-XXXXXXXXXX` with your publisher ID.
4. Replace slot IDs in each page's `<AdSlot slot="..." />` with your actual slot IDs.

Ad slots are placed at:
- After the hero tool (horizontal leaderboard)
- Mid-page (rectangle)
- Each page has 2 slots = good density without penalty

---

## Upgrading the Resolver

The backend scraper (`backend/resolvers/instagram.js`) uses public Instagram pages.
Instagram changes its structure often. When it breaks, swap the resolver:

**Option A — RapidAPI (recommended for production)**
```js
// In resolvers/instagram.js, replace resolveReel with:
const res = await axios.get('https://instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com/get-info-rapidapi', {
  params: { url },
  headers: { 'X-RapidAPI-Key': process.env.RAPIDAPI_KEY, 'X-RapidAPI-Host': '...' }
})
```

**Option B — yt-dlp subprocess (self-hosted)**
```js
import { execFile } from 'child_process'
// spawn yt-dlp with the URL, capture JSON output
```

---

## Deployment

### Frontend → Vercel (recommended)
```bash
cd frontend
vercel deploy
```
Set `NEXT_PUBLIC_API_URL` to your backend URL in Vercel environment variables.

### Backend → Railway / Render / VPS
```bash
cd backend
# Set PORT and FRONTEND_URL env vars on your platform
npm start
```

### Docker (optional)
A `Dockerfile` can be added to each subfolder for containerized deployment.

---

## SEO Checklist
- [x] Unique `<title>` + `<meta description>` per page
- [x] Canonical URLs
- [x] FAQ JSON-LD schema (rich results)
- [x] XML sitemap (`/sitemap.xml`)
- [x] robots.txt
- [x] Open Graph tags
- [x] Responsive mobile design
- [ ] Add Google Analytics (replace UA-XXXXXXXXX in layout.tsx)
- [ ] Submit sitemap to Google Search Console

---

## Legal
This tool is for personal use only. See `/dmca`, `/privacy-policy`, and `/terms` pages.
