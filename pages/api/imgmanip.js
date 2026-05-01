// pages/api/imgmanip.js
// Install dependency: npm install sharp

import sharp from 'sharp'

const ALLOWED_EFFECTS = ['grayscale', 'blur', 'flip', 'flop', 'negate', 'sepia', 'rotate90', 'rotate180', 'pixelate']

async function fetchImageBuffer(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to fetch image: ${res.status}`)
  const arrayBuffer = await res.arrayBuffer()
  return Buffer.from(arrayBuffer)
}

function resolveUrl(raw) {
  try {
    const decoded = decodeURIComponent(raw)
    new URL(decoded)
    return decoded
  } catch {
    new URL(raw)
    return raw
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')

  const { url, effect = 'grayscale' } = req.query

  // ── Validasi ──────────────────────────────────────────────
  if (!url) {
    return res.status(400).json({
      status: 400,
      end_point: '/api/imgmanip',
      method: 'GET',
      error: 'Missing required query param: url',
      example: '/api/imgmanip?url=https://example.com/image.jpg&effect=grayscale',
      available_effects: ALLOWED_EFFECTS,
    })
  }

  if (!ALLOWED_EFFECTS.includes(effect)) {
    return res.status(400).json({
      status: 400,
      end_point: '/api/imgmanip',
      method: 'GET',
      error: `Unknown effect "${effect}"`,
      available_effects: ALLOWED_EFFECTS,
    })
  }

  let decodedUrl
  try {
    decodedUrl = decodeURIComponent(url)
    new URL(decodedUrl) // validasi format URL
  } catch {
    return res.status(400).json({ status: 400, error: 'Invalid URL format' })
  }

  // ── Proses gambar ─────────────────────────────────────────
  try {
    const inputBuffer = await fetchImageBuffer(decodedUrl)
    let pipeline = sharp(inputBuffer)

    switch (effect) {
      case 'grayscale':
        pipeline = pipeline.grayscale()
        break
      case 'blur':
        pipeline = pipeline.blur(5)
        break
      case 'flip':
        pipeline = pipeline.flip()        // vertikal
        break
      case 'flop':
        pipeline = pipeline.flop()        // horizontal
        break
      case 'negate':
        pipeline = pipeline.negate()      // invert warna
        break
      case 'sepia':
        // Sharp tidak punya sepia native, pakai tint manual
        pipeline = pipeline.tint({ r: 112, g: 66, b: 20 })
        break
      case 'rotate90':
        pipeline = pipeline.rotate(90)
        break
      case 'rotate180':
        pipeline = pipeline.rotate(180)
        break
      case 'pixelate':
        // Pixelate = resize kecil lalu resize balik (nearest)
        const meta = await sharp(inputBuffer).metadata()
        const w = meta.width || 200
        const h = meta.height || 200
        pipeline = pipeline
          .resize(Math.max(1, Math.floor(w / 12)), Math.max(1, Math.floor(h / 12)), { kernel: 'nearest' })
          .resize(w, h, { kernel: 'nearest' })
        break
    }

    const outputBuffer = await pipeline.png().toBuffer()

    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', 'public, max-age=3600')
    res.status(200).end(outputBuffer)

  } catch (err) {
    console.error('[imgmanip] Error:', err.message)
    res.status(500).json({
      status: 500,
      end_point: '/api/imgmanip',
      error: err.message || 'Failed to process image',
    })
  }
}