import { createCanvas, loadImage } from 'canvas'
import path from 'path'
import fs from 'fs'

// ===== Template Cache (biar lebih cepat) =====
const templatePath = path.join(process.cwd(), 'public', 'assets', 'garbage.png')
let templateCache = null

async function getTemplate() {
  if (!templateCache) {
    templateCache = await loadImage(templatePath)
  }
  return templateCache
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')

  const { avatar } = req.query

  if (!avatar) {
    return res.status(400).json({
      status: 400,
      end_point: '/api/imgoverlay/garbage',
      error: 'Missing required query param: avatar',
      example: '/api/imgoverlay/garbage?avatar=https://example.com/avatar.png',
    })
  }

  let avatarUrl
try {
  // Coba decode dulu (kalau encoded)
  const decoded = decodeURIComponent(avatar)
  new URL(decoded)
  avatarUrl = decoded
} catch {
  // Kalau gagal decode, coba pakai langsung (kalau sudah plain URL)
  try {
    new URL(avatar)
    avatarUrl = avatar
  } catch {
    return res.status(400).json({
      status: 400,
      error: 'Invalid avatar URL format',
    })
  }
}

  if (!fs.existsSync(templatePath)) {
    return res.status(500).json({
      status: 500,
      error: 'Template file not found',
      expected_path: 'public/assets/garbage.png',
    })
  }

  try {
    // ===== Load Images =====
    const [avatarImg, templateImg] = await Promise.all([
      loadImage(avatarUrl),
      getTemplate()
    ])

    // ===== Canvas =====
    const canvas = createCanvas(600, 600)
    const ctx = canvas.getContext('2d')

    // ===== Avatar (circle) =====
    ctx.save()
    ctx.beginPath()
    ctx.arc(185, 200, 130, 0, Math.PI * 2) // (55+130, 70+130)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(avatarImg, 55, 70, 260, 250)
    ctx.restore()

    // ===== Template =====
    ctx.drawImage(templateImg, 0, 0)

    // ===== Output =====
    const buffer = canvas.toBuffer('image/png')

    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', 'public, max-age=3600')
    res.status(200).end(buffer)

  } catch (err) {
    console.error('[imgoverlay/garbage] Error:', err.message)
    res.status(500).json({
      status: 500,
      end_point: '/api/imgoverlay/garbage',
      error: err.message,
    })
  }
}