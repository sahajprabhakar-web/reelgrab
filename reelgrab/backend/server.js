import Fastify from 'fastify'
import cors from '@fastify/cors'
import rateLimit from '@fastify/rate-limit'
import { resolveReel, resolveAudio } from './resolvers/instagram.js'

const fastify = Fastify({ logger: true })

// ── Plugins ──────────────────────────────────────────────────────────────────
await fastify.register(cors, {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET', 'POST'],
})

await fastify.register(rateLimit, {
  max: 30,          // 30 requests …
  timeWindow: '1 minute',  // … per minute per IP
  errorResponseBuilder: () => ({
    statusCode: 429,
    error: 'Too Many Requests',
    message: 'Slow down! Max 30 requests per minute.',
  }),
})

// ── Health ────────────────────────────────────────────────────────────────────
fastify.get('/health', async () => ({ status: 'ok', ts: Date.now() }))

// ── POST /api/resolve  (video + audio links) ──────────────────────────────────
fastify.post('/api/resolve', {
  schema: {
    body: {
      type: 'object',
      required: ['url'],
      properties: {
        url: { type: 'string', format: 'uri' },
        type: { type: 'string', enum: ['video', 'audio'], default: 'video' },
      },
    },
    response: {
      200: {
        type: 'object',
        properties: {
          ok:        { type: 'boolean' },
          type:      { type: 'string' },
          filename:  { type: 'string' },
          thumbnail: { type: 'string' },
          caption:   { type: 'string' },
          links: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                label:   { type: 'string' },
                url:     { type: 'string' },
                quality: { type: 'string' },
                ext:     { type: 'string' },
              },
            },
          },
        },
      },
    },
  },
}, async (request, reply) => {
  const { url, type = 'video' } = request.body

  // Basic Instagram URL validation
  if (!url.match(/instagram\.com\/(reel|p|tv)\//)) {
    return reply.status(400).send({
      ok: false,
      message: 'Please provide a valid Instagram Reel / Post URL.',
    })
  }

  try {
    const result = type === 'audio'
      ? await resolveAudio(url)
      : await resolveReel(url)
    return { ok: true, type, ...result }
  } catch (err) {
    fastify.log.error(err)
    return reply.status(502).send({
      ok: false,
      message: err.message || 'Could not fetch media. Instagram may have updated its API.',
    })
  }
})

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000
try {
  await fastify.listen({ port: PORT, host: '0.0.0.0' })
  console.log(`\n🚀  ReelGrab API running → http://localhost:${PORT}\n`)
} catch (err) {
  fastify.log.error(err)
  process.exit(1)
}
