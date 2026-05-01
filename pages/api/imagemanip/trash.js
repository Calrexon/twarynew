import sharp from 'sharp'
import path from 'path'
import fs from 'fs'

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

async function readBmpAsRaw(bmpPath) {
  const buf = fs.readFileSync(bmpPath)
  const pixelOffset  = buf.readUInt32LE(10)
  const width        = buf.readInt32LE(18)
  const height       = buf.readInt32LE(22)
  const bitsPerPixel = buf.readUInt16LE(28)
  const isTopDown    = height < 0
  const absHeight    = Math.abs(height)
  const bytesPerPixel = bitsPerPixel / 8
  const rowSize      = Math.floor((bitsPerPixel * width + 31) / 32) * 4
  const rgbaBuffer   = Buffer.alloc(width * absHeight * 4)

  for (let row = 0; row < absHeight; row++) {
    const srcRow    = isTopDown ? row : (absHeight - 1 - row)
    const srcOffset = pixelOffset + srcRow * rowSize
    for (let col = 0; col < width; col++) {
      const srcPixel = srcOffset + col * bytesPerPixel
      const dstPixel = (row * width + col) * 4
      rgbaBuffer[dstPixel + 0] = buf[srcPixel + 2]
      rgbaBuffer[dstPixel + 1] = buf[srcPixel + 1]
      rgbaBuffer[dstPixel + 2] = buf[srcPixel + 0]
      rgbaBuffer[dstPixel + 3] = bytesPerPixel === 4 ? buf[srcPixel + 3] : 255
    }
  }
  return { rgbaBuffer, width, height: absHeight }
}

async function fetchImageBuffer(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed fetch image: HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')

  const { avatar0 } = req.query
  if (!avatar0) {
    return res.status(400).json({
      status: 400,
      end_point: '/api/imgoverlay/trash',
      error: 'Missing required query param: avatar0',
      example: '/api/imgoverlay/trash?avatar0=https://example.com/avatar.png',
    })
  }

  let decodedUrl
  try {
    decodedUrl = resolveUrl(avatar0)
  } catch {
    return res.status(400).json({ status: 400, error: 'Invalid avatar URL format' })
  }

  const templatePath = path.join(process.cwd(), 'public', 'assets', 'trash.bmp')
  if (!fs.existsSync(templatePath)) {
    return res.status(500).json({
      status: 500,
      error: 'Template file not found',
      expected_path: 'public/assets/trash.bmp',
    })
  }

  try {
    const { rgbaBuffer, width, height } = await readBmpAsRaw(templatePath)
    const templateBuffer = await sharp(rgbaBuffer, {
      raw: { width, height, channels: 4 },
    }).png().toBuffer()

    const avatarRaw       = await fetchImageBuffer(decodedUrl)
    const avatarProcessed = await sharp(avatarRaw)
      .resize(483, 483)
      .blur(6)
      .ensureAlpha()
      .png()
      .toBuffer()

    const outputBuffer = await sharp(templateBuffer)
      .composite([{ input: avatarProcessed, left: 480, top: 0, blend: 'over' }])
      .png().toBuffer()

    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', 'public, max-age=3600')
    res.status(200).end(outputBuffer)
  } catch (err) {
    console.error('[imgoverlay/trash] Error:', err.message)
    res.status(500).json({ status: 500, end_point: '/api/imgoverlay/trash', error: err.message })
  }
}