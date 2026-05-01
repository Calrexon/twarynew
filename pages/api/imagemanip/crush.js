import { createCanvas, loadImage } from 'canvas'
import path from 'path'

const templatePath = path.join(process.cwd(), 'public', 'assets', 'crush.png')
let templateCache = null

async function getTemplate() {
  if (!templateCache) templateCache = await loadImage(templatePath)
  return templateCache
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

  const { avatar, target } = req.query

  if (!avatar) {
    return res.status(400).json({
      status: 400,
      end_point: '/api/imgoverlay/crush',
      error: 'Missing required query param: avatar',
    })
  }
  if (!target) {
    return res.status(400).json({
      status: 400,
      end_point: '/api/imgoverlay/crush',
      error: 'Missing required query param: target',
    })
  }

  let avatarUrl, targetUrl
  try {
    avatarUrl = resolveUrl(avatar)
    targetUrl = resolveUrl(target)
  } catch {
    return res.status(400).json({ status: 400, error: 'Invalid URL format' })
  }

  try {
    const [avatarImg, targetImg, templateImg] = await Promise.all([
      loadImage(avatarUrl),
      loadImage(targetUrl),
      getTemplate()
    ])

    const canvas = createCanvas(600, 873)
    const ctx = canvas.getContext('2d')

    ctx.save()
    ctx.translate(125, 493)
    ctx.rotate(-0.07)
    ctx.drawImage(targetImg, 0, 0, 300, 380)
    ctx.restore()

    ctx.drawImage(templateImg, 0, 0)

    ctx.save()
    ctx.beginPath()
    ctx.arc(470, 115, 65, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(avatarImg, 405, 50, 130, 130)
    ctx.restore()

    const buffer = canvas.toBuffer('image/png')
    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', 'public, max-age=3600')
    res.status(200).end(buffer)
  } catch (err) {
    console.error('[imgoverlay/crush] Error:', err.message)
    res.status(500).json({ status: 500, end_point: '/api/imgoverlay/crush', error: err.message })
  }
}