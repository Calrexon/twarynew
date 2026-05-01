import { createCanvas, loadImage } from 'canvas'
import path from 'path'

const ENDPOINT = '/api/imagemanip/werebestie'
const templatePath = path.join(process.cwd(), 'public', 'assets', 'werebestie.png') // ganti dengan file template Anda

// ==================== KONFIGURASI (VERSI 736x752) ====================
const CONFIG = {
  // Ukuran canvas (sesuai template baru)
  canvas: {
    width: 736,
    height: 752
  },
  
  // Konfigurasi lingkaran (berdasarkan data Canva)
  circles: {
    // Lingkaran kiri (avatar)
    left: {
      canvaX: 156.8,      // posisi X pojok kiri atas
      canvaY: 91.5,       // posisi Y pojok kiri atas
      diameter: 220.8,    // ukuran lingkaran
      offsetX: 0,         // geser kiri/kanan (negatif=kiri, positif=kanan)
      offsetY: 0          // geser atas/bawah (negatif=atas, positif=bawah)
    },
    // Lingkaran kanan (target)
    right: {
      canvaX: 377.6,      // posisi X pojok kiri atas
      canvaY: 108.9,      // posisi Y pojok kiri atas
      diameter: 220.8,    // ukuran lingkaran
      offsetX: 0,
      offsetY: 0
    }
  },
  
  // Pengaturan gambar di dalam lingkaran
  imageScaling: {
    mode: 'cover',
    scale: 1.0,           // >1 = lebih besar, <1 = lebih kecil
  },
  
  // Cache & response
  cacheMaxAge: 3600,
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
    return {
      x: circleCenter.x - (targetSize / 2),
      y: circleCenter.y - (targetSize / 2),
      width: targetSize,
      height: targetSize
    }
  }
  
  const imgRatio = img.width / img.height
  let drawWidth = targetSize
  let drawHeight = targetSize
  
  if (mode === 'cover') {
    if (imgRatio > 1) {
      drawHeight = targetSize / imgRatio
    } else {
      drawWidth = targetSize * imgRatio
    }
  } else if (mode === 'contain') {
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
      end_point: ENDPOINT,
      error: 'Invalid URL format for avatar or target'
    })
  }

  try {
    const [avatarImg, targetImg, templateImg] = await Promise.all([
      loadImage(avatarUrl),
      loadImage(targetUrl),
      getTemplate(),
    ])

    // Buat canvas sesuai ukuran template
    const canvas = createCanvas(CONFIG.canvas.width, CONFIG.canvas.height)
    const ctx = canvas.getContext('2d')

    // Gambar template sebagai background
    ctx.drawImage(templateImg, 0, 0, CONFIG.canvas.width, CONFIG.canvas.height)

    // Hitung posisi lingkaran
    const leftCircle = getCircleCenter(CONFIG.circles.left)
    const rightCircle = getCircleCenter(CONFIG.circles.right)

    // === Lingkaran kiri (avatar) ===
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

    // === Lingkaran kanan (target) ===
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

    const buffer = canvas.toBuffer('image/png')

    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', `public, max-age=${CONFIG.cacheMaxAge}`)
    res.status(200).end(buffer)
  } catch (err) {
    console.error('[imagemanip/werebestie] Error:', err.message)
    res.status(500).json({
      status: 500,
      end_point: ENDPOINT,
      error: err.message
    })
  }
}