import { createCanvas, loadImage, registerFont } from 'canvas'
import path from 'path'

const fontPath = path.join(process.cwd(), 'public', 'assets', 'Roboto-Bold.ttf')
try {
  registerFont(fontPath, { family: 'Roboto', weight: 'bold' })
} catch (error) {
  console.warn('Failed to load font:', error)
}

const ENDPOINT = '/api/imagemanip/ship'
const templatePath = path.join(process.cwd(), 'public', 'assets', 'ship.png')

// ==================== KONFIGURASI (610x200) ====================
const CONFIG = {
  // Ukuran canvas
  canvas: {
    width: 610,
    height: 200
  },
  
  // Konfigurasi lingkaran (2 circle sejajar)
  circles: {
    // Circle pertama (kiri)
    first: {
      x: 20,
      y: 20,
      width: 153.2,
      height: 153.2,
      offsetX: 0,
      offsetY: 0
    },
    // Circle kedua (kanan)
    second: {
      x: 436.8,
      y: 20,
      width: 153.2,
      height: 153.2,
      offsetX: 0,
      offsetY: 0
    }
  },
  
  // Konfigurasi teks persentase
  percentage: {
    x: 268.4,
    y: 76.1,
    width: 73.2,
    height: 41.1,
    fontSize: 32,
    fontFamily: 'Roboto, sans-serif',
    fontWeight: 'bold',
    color: '#e0dbddff',
    textAlign: 'center',
    textBaseline: 'middle'
  },
  
  // Pengaturan gambar di dalam lingkaran
  imageScaling: {
    mode: 'cover',
    scale: 1.0,
  },
  
  // Cache & response
  cacheMaxAge: 3600,
}

// Helper: hitung posisi center untuk circle
function getCircleCenter(circle) {
  return {
    x: circle.x + (circle.width / 2) + circle.offsetX,
    y: circle.y + (circle.height / 2) + circle.offsetY,
    radiusX: circle.width / 2,
    radiusY: circle.height / 2
  }
}

// Helper: hitung ukuran dan posisi gambar
function getImageDrawParams(img, circleCenter, scale, mode) {
  const targetWidth = circleCenter.radiusX * 2 * scale
  const targetHeight = circleCenter.radiusY * 2 * scale
  
  if (mode === 'stretch') {
    return {
      x: circleCenter.x - (targetWidth / 2),
      y: circleCenter.y - (targetHeight / 2),
      width: targetWidth,
      height: targetHeight
    }
  }
  
  const imgRatio = img.width / img.height
  const targetRatio = targetWidth / targetHeight
  let drawWidth = targetWidth
  let drawHeight = targetHeight
  
  if (mode === 'cover') {
    if (imgRatio > targetRatio) {
      drawWidth = targetHeight * imgRatio
    } else {
      drawHeight = targetWidth / imgRatio
    }
  } else if (mode === 'contain') {
    if (imgRatio > targetRatio) {
      drawWidth = targetWidth
      drawHeight = targetWidth / imgRatio
    } else {
      drawWidth = targetHeight * imgRatio
      drawHeight = targetHeight
    }
  }
  
  return {
    x: circleCenter.x - (drawWidth / 2),
    y: circleCenter.y - (drawHeight / 2),
    width: drawWidth,
    height: drawHeight
  }
}

// Helper: menyesuaikan ukuran font agar teks pas dalam box
function calculateFontSize(ctx, text, maxWidth, maxHeight, initialSize) {
  let fontSize = initialSize
  
  ctx.font = `${fontSize}px ${CONFIG.percentage.fontFamily}`
  let metrics = ctx.measureText(text)
  
  while ((metrics.width > maxWidth || fontSize > maxHeight * 0.8) && fontSize > 10) {
    fontSize--
    ctx.font = `${fontSize}px ${CONFIG.percentage.fontFamily}`
    metrics = ctx.measureText(text)
  }
  
  return fontSize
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

  const { avatar, target, percentage } = req.query

  // Validate percentage
  let percentValue = null
  let showPercentage = false
  
  if (percentage !== undefined) {
    showPercentage = true
    if (percentage === '' || percentage.toLowerCase() === 'random') {
      percentValue = Math.floor(Math.random() * 101)
    } else {
      percentValue = parseInt(percentage)
      if (isNaN(percentValue) || percentValue < 0 || percentValue > 100) {
        return res.status(400).json({
          status: 400,
          end_point: ENDPOINT,
          error: 'Percentage must be between 0 and 100'
        })
      }
    }
  }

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

    // Gambar template sebagai background
    ctx.drawImage(templateImg, 0, 0, CONFIG.canvas.width, CONFIG.canvas.height)

    // Hitung posisi circles
    const firstCircle = getCircleCenter(CONFIG.circles.first)
    const secondCircle = getCircleCenter(CONFIG.circles.second)

    // === Circle pertama (avatar) - kiri ===
    const firstParams = getImageDrawParams(
      avatarImg,
      firstCircle,
      CONFIG.imageScaling.scale,
      CONFIG.imageScaling.mode
    )
    
    ctx.save()
    ctx.beginPath()
    ctx.ellipse(
      firstCircle.x, 
      firstCircle.y, 
      firstCircle.radiusX, 
      firstCircle.radiusY, 
      0, 
      0, 
      Math.PI * 2
    )
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(avatarImg, firstParams.x, firstParams.y, firstParams.width, firstParams.height)
    ctx.restore()

    // === Circle kedua (target) - kanan ===
    const secondParams = getImageDrawParams(
      targetImg,
      secondCircle,
      CONFIG.imageScaling.scale,
      CONFIG.imageScaling.mode
    )
    
    ctx.save()
    ctx.beginPath()
    ctx.ellipse(
      secondCircle.x, 
      secondCircle.y, 
      secondCircle.radiusX, 
      secondCircle.radiusY, 
      0, 
      0, 
      Math.PI * 2
    )
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(targetImg, secondParams.x, secondParams.y, secondParams.width, secondParams.height)
    ctx.restore()

    // === Gambar teks persentase ===
    if (showPercentage) {
      const percentageText = `${percentValue}%`
      const { x, y, width, height, fontFamily, fontWeight, color, textAlign, textBaseline } = CONFIG.percentage
      
      ctx.save()
      
      // Hitung ukuran font optimal
      const fontSize = calculateFontSize(ctx, percentageText, width, height, CONFIG.percentage.fontSize)
      
      // Set style teks
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`
      ctx.fillStyle = color
      ctx.textAlign = textAlign
      ctx.textBaseline = textBaseline
      
      // Gambar teks di tengah box
      const textX = x + (width / 2)
      const textY = y + (height / 2)
      
      ctx.fillText(percentageText, textX, textY)
      ctx.restore()
    }

    // Send response
    const buffer = canvas.toBuffer('image/png')
    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', `public, max-age=${CONFIG.cacheMaxAge}`)
    res.status(200).end(buffer)
  } catch (err) {
    console.error('[imagemanip/ship] Error:', err.message)
    res.status(500).json({
      status: 500,
      end_point: ENDPOINT,
      error: err.message
    })
  }
}