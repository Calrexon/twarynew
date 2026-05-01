import { createCanvas, loadImage } from 'canvas'
import path from 'path'

const ENDPOINT = '/api/imagemanip/hug'
const templatePath = path.join(process.cwd(), 'public', 'assets', 'hug.png')

// ==================== KONFIGURASI MUDAH DIUBAH ====================
const CONFIG = {
  // Ukuran canvas (sama dengan ukuran template)
  canvas: {
    width: 250,
    height: 232
  },
  
  // Konfigurasi lingkaran
  circles: {
    // Lingkaran kiri (untuk avatar)
    left: {
      // Posisi dari Canva (X, Y pojok kiri atas)
      canvaX: 67.5,
      canvaY: 67.7,
      diameter: 85,        // <-- ubah untuk memperbesar/kecil lingkaran
      // Offset penyesuaian manual jika perlu (opsional)
      offsetX: -5,
      offsetY: 0
    },
    // Lingkaran kanan (untuk target)
    right: {
      canvaX: 155.3,
      canvaY: 73.1,
      diameter: 80,        // <-- ubah untuk memperbesar/kecil lingkaran
      offsetX: -2,
      offsetY: 0
    }
  },
  
  // Pengaturan gambar di dalam lingkaran
  imageScaling: {
    // Mode: 'cover' (memenuhi lingkaran), 'contain' (muat semua), 'stretch' (meregang)
    mode: 'cover',
    // Faktor skala tambahan (1 = normal, >1 = lebih besar, <1 = lebih kecil)
    scale: 1.0  // <-- ubah ini untuk memperbesar/kecil gambar di dalam lingkaran
  },
  
  // Cache & response
  cacheMaxAge: 3600,  // detik
}

// Helper: hitung posisi center lingkaran
function getCircleCenter(circle) {
  const radius = circle.diameter / 2
  return {
    x: circle.canvaX + radius + circle.offsetX,
    y: circle.canvaY + radius + circle.offsetY,
    radius: radius
  }
}

// Helper: hitung ukuran dan posisi gambar agar pas di lingkaran
function getImageDrawParams(img, circleCenter, scale, mode) {
  const targetSize = circleCenter.radius * 2 * scale
  
  if (mode === 'stretch') {
    // Meregangkan penuh ke lingkaran
    return {
      x: circleCenter.x - (targetSize / 2),
      y: circleCenter.y - (targetSize / 2),
      width: targetSize,
      height: targetSize
    }
  }
  
  // Hitung aspect ratio
  const imgRatio = img.width / img.height
  let drawWidth = targetSize
  let drawHeight = targetSize
  
  if (mode === 'cover') {
    // Memenuhi lingkaran (bisa terpotong)
    if (imgRatio > 1) {
      drawHeight = targetSize / imgRatio
    } else {
      drawWidth = targetSize * imgRatio
    }
  } else if (mode === 'contain') {
    // Muat semua gambar (mungkin ada background kosong)
    if (imgRatio > 1) {
      drawWidth = targetSize
      drawHeight = targetSize / imgRatio
    } else {
      drawWidth = targetSize * imgRatio
      drawHeight = targetSize
    }
  }
  
  return {
    x: circleCenter.x - (drawWidth / 2),
    y: circleCenter.y - (drawHeight / 2),
    width: drawWidth,
    height: drawHeight
  }
}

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
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')

  // Only allow GET method
  if (req.method !== 'GET') {
    return res.status(405).json({
      status: 405,
      end_point: ENDPOINT,
      error: 'Method not allowed'
    })
  }

  const { avatar, target } = req.query

  // Validate required parameters
  if (!avatar) {
    return res.status(400).json({
      status: 400,
      end_point: ENDPOINT,
      error: 'Missing required query param: avatar',
    })
  }
  if (!target) {
    return res.status(400).json({
      status: 400,
      end_point: ENDPOINT,
      error: 'Missing required query param: target',
    })
  }

  let avatarUrl, targetUrl
  try {
    avatarUrl = resolveUrl(avatar)
    targetUrl = resolveUrl(target)
  } catch {
    return res.status(400).json({
      status: 400,
      error: 'Invalid URL format for avatar or target'
    })
  }

  try {
    const [avatarImg, targetImg, templateImg] = await Promise.all([
      loadImage(avatarUrl),
      loadImage(targetUrl),
      getTemplate(),
    ])

    // Buat canvas
    const canvas = createCanvas(CONFIG.canvas.width, CONFIG.canvas.height)
    const ctx = canvas.getContext('2d')

    // Gambar template
    ctx.drawImage(templateImg, 0, 0, CONFIG.canvas.width, CONFIG.canvas.height)

    // Hitung posisi lingkaran
    const leftCircle = getCircleCenter(CONFIG.circles.left)
    const rightCircle = getCircleCenter(CONFIG.circles.right)

    // === Gambar lingkaran kiri (avatar) ===
    const leftParams = getImageDrawParams(
      avatarImg,
      leftCircle,
      CONFIG.imageScaling.scale,
      CONFIG.imageScaling.mode
    )
    
    ctx.save()
    ctx.beginPath()
    ctx.arc(leftCircle.x, leftCircle.y, leftCircle.radius, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(avatarImg, leftParams.x, leftParams.y, leftParams.width, leftParams.height)
    ctx.restore()

    // === Gambar lingkaran kanan (target) ===
    const rightParams = getImageDrawParams(
      targetImg,
      rightCircle,
      CONFIG.imageScaling.scale,
      CONFIG.imageScaling.mode
    )
    
    ctx.save()
    ctx.beginPath()
    ctx.arc(rightCircle.x, rightCircle.y, rightCircle.radius, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(targetImg, rightParams.x, rightParams.y, rightParams.width, rightParams.height)
    ctx.restore()

    // Send response
    const buffer = canvas.toBuffer('image/png')
    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', `public, max-age=${CONFIG.cacheMaxAge}`)
    res.status(200).end(buffer)
  } catch (err) {
    console.error('[imagemanip/hug] Error:', err.message)
    res.status(500).json({
      status: 500,
      end_point: ENDPOINT,
      error: err.message
    })
  }
}