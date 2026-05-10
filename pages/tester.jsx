// pages/tester.js
import Head from 'next/head'
import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import NavBar from '../components/NavBar'
import Ticker from '../components/Ticker'
import Footer from '../components/Footer'

// Constants
const EFFECTS = [
  { value: 'grayscale', label: 'Grayscale', desc: 'Black & white effect' },
  { value: 'blur', label: 'Blur', desc: 'Blur effect' },
  { value: 'flip', label: 'Flip', desc: 'Vertical flip' },
  { value: 'flop', label: 'Flop', desc: 'Horizontal mirror' },
  { value: 'negate', label: 'Negate', desc: 'Color inversion' },
  { value: 'sepia', label: 'Sepia', desc: 'Vintage effect' },
  { value: 'rotate90', label: 'Rotate 90°', desc: 'Rotate 90 degrees' },
  { value: 'rotate180', label: 'Rotate 180°', desc: 'Rotate 180 degrees' },
  { value: 'pixelate', label: 'Pixelate', desc: 'Pixel effect' },
]

const OVERLAYS = [
  {
    value: 'crush', label: 'Crush', endpoint: '/v1/imagemanip/crush',
    mode: 'dual', params: ['avatar', 'target'],
    inputs: [
      { label: 'Your Avatar URL', placeholder: 'https://example.com/avatar.jpg' },
      { label: 'Crush URL', placeholder: 'https://example.com/target.jpg' },
    ],
    desc: 'Crush meme template', note: 'Avatar (circle) at (405, 50) · Target at (125, 493)',
  },
  {
    value: 'hug', label: 'Hug', endpoint: '/v1/imagemanip/hug',
    mode: 'dual', params: ['avatar', 'target'],
    inputs: [
      { label: 'Your Avatar URL', placeholder: 'https://example.com/avatar.jpg' },
      { label: 'Target URL', placeholder: 'https://example.com/target.jpg' },
    ],
    desc: 'Hug meme template', note: 'Avatar (circle) at (405, 50) · Target at (125, 493)',
  },
  {
    value: 'werebestie', label: 'Were Bestie', endpoint: '/v1/imagemanip/werebestie',
    mode: 'dual', params: ['avatar', 'target'],
    inputs: [
      { label: 'Your Avatar URL', placeholder: 'https://example.com/avatar.jpg' },
      { label: 'Target URL', placeholder: 'https://example.com/target.jpg' },
    ],
    desc: 'Were Bestie meme template', note: 'Avatar (circle) at (405, 50) · Target at (125, 493)',
  },
  {
    value: 'kitabestie', label: 'Kitabestie', endpoint: '/v1/imagemanip/kitabestie',
    mode: 'dual', params: ['avatar', 'target'],
    inputs: [
      { label: 'Your Avatar URL', placeholder: 'https://example.com/avatar.jpg' },
      { label: 'Target URL', placeholder: 'https://example.com/target.jpg' },
    ],
    desc: 'Kitabestie meme template', note: 'Avatar (circle) at (405, 50) · Target at (125, 493)',
  },
  {
    value: 'garbage', label: 'Garbage', endpoint: '/v1/imagemanip/garbage',
    mode: 'single', params: ['avatar'],
    inputs: [{ label: 'Avatar URL', placeholder: 'https://example.com/avatar.jpg' }],
    desc: 'Garbage meme template', note: '250×250 avatar at position (55, 70)',
  },
  {
    value: 'ship', label: 'Ship', endpoint: '/v1/imagemanip/ship',
    mode: 'dual', params: ['avatar', 'target', 'percentage'],
    inputs: [
      { label: 'Your Avatar URL', placeholder: 'https://example.com/avatar.jpg' },
      { label: 'Target URL', placeholder: 'https://example.com/target.jpg' },
      { label: 'Percentage', placeholder: '1-100, "random", or empty to hide', optional: true, type: 'text' },
    ],
    desc: 'Love meter with ships', note: '73×41 image at (691, 99). Use single image for self-ship.',
  },
  {
    value: 'chain', label: 'Chain', endpoint: '/v1/imagemanip/chain',
    mode: 'dual', params: ['avatar', 'target'],
    inputs: [
      { label: 'Your Avatar URL', placeholder: 'https://example.com/avatar.jpg' },
      { label: 'Target URL', placeholder: 'https://example.com/target.jpg' },
    ],
    desc: 'Chain you with someone', note: '736 image at (0, 0).',
  },
  {
    value: 'mywife', label: 'My Wife', endpoint: '/v1/imagemanip/mywife',
    mode: 'single', params: ['avatar'],
    inputs: [{ label: 'Avatar URL', placeholder: 'https://example.com/avatar.jpg' }],
    desc: 'MyWife meme template', note: '250×250 avatar at position (55, 70)',
  },
  {
    value: 'flower', label: 'Flower', endpoint: '/v1/imagemanip/flower',
    mode: 'single', params: ['avatar'],
    inputs: [{ label: 'Avatar URL', placeholder: 'https://example.com/avatar.jpg' }],
    desc: 'Eminem Flower template', note: '250×250 avatar at position (55, 70)',
  },
]

const ENDPOINTS = [
  { label: '/gombal', path: '/v1/text/gombal', desc: 'Pickup lines' },
  { label: '/bible', path: '/v1/text/bible', desc: 'Bible verses' },
  { label: '/jokereceh', path: '/v1/text/jokereceh', desc: 'Dad Joke' },
];

const BASE_URL = 'https://apitwary.sytes.net'
const SAMPLES = [
  'https://i.pravatar.cc/300?img=1',
  'https://i.pravatar.cc/300?img=12',
  'https://i.pravatar.cc/300?img=33',
]

// Syntax highlighting
function syntaxHighlight(json) {
  if (!json) return ''
  return json
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        let cls = 'json-number'
        if (/^"/.test(match)) {
          cls = /:$/.test(match) ? 'json-key' : 'json-string'
        } else if (/true|false/.test(match)) {
          cls = 'json-bool'
        } else if (/null/.test(match)) {
          cls = 'json-null'
        }
        return `<span class="${cls}">${match}</span>`
      }
    )
}

// Simple Endpoint Tab
function SimpleTab() {
  const [activeEp, setActiveEp] = useState(null)
  const [loading, setLoading] = useState(false)
  const [respData, setRespData] = useState(null)
  const [elapsed, setElapsed] = useState(null)
  const [status, setStatus] = useState(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(null)

  const runEp = useCallback(async (ep, i) => {
    setActiveEp(i)
    setLoading(true)
    setRespData(null)
    setElapsed(null)
    setStatus(null)
    setError(null)
    
    const t0 = performance.now()
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 10000)
      
      const res = await fetch(BASE_URL + ep.path, { signal: controller.signal })
      clearTimeout(timeoutId)
      
      const ms = Math.round(performance.now() - t0)
      const data = await res.json()
      
      setStatus(res.status)
      setElapsed(ms)
      setRespData(JSON.stringify(data, null, 2))
    } catch (err) {
      const ms = Math.round(performance.now() - t0)
      setElapsed(ms)
      
      if (err.name === 'AbortError') {
        setError('Request timeout after 10 seconds')
        setStatus('TIMEOUT')
        setRespData('Request timed out. Please try again.')
      } else {
        setError('Failed to fetch data. Check if the server is online.')
        setStatus('ERR')
        setRespData(`Error: ${err.message}`)
      }
    }
    setLoading(false)
  }, [])

  const copyResp = useCallback(() => {
    if (!respData) return
    navigator.clipboard.writeText(respData).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [respData])

  const isOk = status && status >= 200 && status < 300

  return (
    <>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '0.5rem', 
        marginBottom: '1.5rem' 
      }}>
        {ENDPOINTS.map((ep, i) => (
          <button
            key={i}
            onClick={() => runEp(ep, i)}
            disabled={loading}
            style={{
              background: activeEp === i ? '#cffc5b' : '#fff',
              border: '3px solid #000',
              borderRadius: 10,
              padding: '0.75rem 1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1,
              transition: 'all 0.15s',
              boxShadow: activeEp === i ? '4px 4px 0 #000' : '2px 2px 0 #000',
              transform: activeEp === i ? 'translate(-2px,-2px)' : 'none',
              textAlign: 'left',
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            <div style={{ 
              fontFamily: "'Space Mono', monospace", 
              fontSize: '0.85rem', 
              fontWeight: 700, 
              color: '#000',
              marginBottom: 4
            }}>
              <span style={{ 
                background: '#000', 
                color: '#cffc5b', 
                padding: '2px 8px', 
                borderRadius: 4, 
                fontSize: '0.7rem',
                marginRight: 8
              }}>GET</span>
              {ep.label}
            </div>
            <div style={{ 
              fontSize: '0.75rem', 
              color: '#555', 
              fontWeight: 500 
            }}>
              {ep.desc}
              {activeEp === i && !loading && respData && !error && (
                <span style={{ 
                  display: 'inline-block',
                  width: 8, 
                  height: 8, 
                  background: '#39FF14', 
                  borderRadius: '50%', 
                  marginLeft: 8,
                  border: '1px solid #000'
                }} />
              )}
            </div>
          </button>
        ))}
      </div>

      <div style={{
        background: '#fff',
        border: '3px solid #000',
        borderRadius: 12,
        boxShadow: '6px 6px 0 #000',
        overflow: 'hidden',
        marginBottom: '2rem',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 1.25rem',
          borderBottom: '3px solid #000',
          background: '#fafafa',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 900, fontSize: '0.85rem', color: '#000' }}>
              Response
            </span>
            {activeEp !== null && (
              <code style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.75rem',
                color: '#555',
                background: '#f0f0f0',
                padding: '2px 8px',
                borderRadius: 4,
              }}>
                {BASE_URL}{ENDPOINTS[activeEp].path}
              </code>
            )}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {elapsed !== null && (
              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#000',
                background: '#f0f0f0',
                padding: '4px 10px',
                borderRadius: 4,
                border: '2px solid #ddd',
              }}>
                {elapsed}ms
              </span>
            )}
            {status !== null && (
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: 4,
                border: '2px solid #000',
                background: isOk ? '#cffc5b' : status === 'TIMEOUT' ? '#f61ca6' : '#FF2079',
                color: isOk ? '#000' : '#fff',
              }}>
                {status}
              </span>
            )}
            <button
              onClick={copyResp}
              disabled={!respData}
              style={{
                background: respData ? '#000' : '#ccc',
                color: respData ? '#cffc5b' : '#888',
                border: '2px solid #000',
                borderRadius: 6,
                padding: '6px 14px',
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: respData ? 'pointer' : 'not-allowed',
                transition: 'all 0.15s',
              }}
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
        </div>
        <div style={{ padding: '1.25rem', minHeight: 300 }}>
          {loading ? (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              height: 300,
              gap: '1rem',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              color: '#555',
            }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                style={{
                  width: 40,
                  height: 40,
                  border: '3px solid #ddd',
                  borderTopColor: '#cffc5b',
                  borderRadius: '50%',
                }}
              />
              Sending request...
            </div>
          ) : error ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: 300,
              gap: '1rem',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              color: '#FF2079',
              textAlign: 'center',
            }}>
              <span style={{ fontSize: '2rem' }}>⚠️</span>
              <p>{error}</p>
              {respData && <pre style={{ 
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.8rem',
                color: '#000',
                background: '#fff3f3',
                padding: '1rem',
                borderRadius: 8,
                border: '2px solid #FF2079',
                maxWidth: '100%',
                overflow: 'auto',
              }}>{respData}</pre>}
            </div>
          ) : respData ? (
            <pre 
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.85rem',
                lineHeight: 1.7,
                color: '#000',
                margin: 0,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
              dangerouslySetInnerHTML={{ __html: syntaxHighlight(respData) }}
            />
          ) : (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 300,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              color: '#999',
            }}>
              Select an endpoint above to start testing 🚀
            </div>
          )}
        </div>
      </div>
    </>
  )
}

// Image Effect Tab
function EffectTab() {
  const [url, setUrl] = useState('')
  const [effect, setEffect] = useState('grayscale')
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const run = useCallback(() => {
    if (!url.trim()) return
    
    setStatus('loading')
    setResult(null)
    setError('')
    
    const apiUrl = `${BASE_URL}/v1/imagemanip/imgrndm?url=${encodeURIComponent(url.trim())}&effect=${effect}`
    
    const img = new Image()
    const timeout = setTimeout(() => {
      setError('Request timeout. The image might be too large or the server is slow.')
      setStatus('error')
    }, 15000)
    
    img.onload = () => {
      clearTimeout(timeout)
      setResult(apiUrl)
      setStatus('success')
    }
    
    img.onerror = () => {
      clearTimeout(timeout)
      setError('Failed to process image. Make sure the URL is valid and publicly accessible.')
      setStatus('error')
    }
    
    img.src = apiUrl
  }, [url, effect])

  useEffect(() => {
    setResult(null)
    setStatus('idle')
    setError('')
  }, [url, effect])

  const copyUrl = useCallback(() => {
    if (!result) return
    navigator.clipboard.writeText(result).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [result])

  const download = useCallback(() => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = `effect_${effect}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }, [result, effect])

  return (
    <>
      <div style={{
        background: '#fff',
        border: '3px solid #000',
        borderRadius: 10,
        padding: '0.75rem 1.25rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.85rem',
        boxShadow: '3px 3px 0 #000',
      }}>
        <span style={{
          background: '#000',
          color: '#cffc5b',
          padding: '2px 8px',
          borderRadius: 4,
          fontSize: '0.7rem',
          fontWeight: 700,
        }}>GET</span>
        <code style={{ color: '#000' }}>/v1/imagemanip/imgrndm?url={'{IMAGE_URL}'}&amp;effect={'{EFFECT}'}</code>
      </div>

      <div style={{
        background: '#fff',
        border: '3px solid #000',
        borderRadius: 12,
        boxShadow: '5px 5px 0 #000',
        padding: '1.5rem',
        marginBottom: '1.5rem',
      }}>
        <label style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: '0.8rem',
          color: '#000',
          display: 'block',
          marginBottom: '0.5rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>Image URL</label>
        <input 
          type="url" 
          placeholder="https://example.com/image.jpg"
          value={url} 
          onChange={e => setUrl(e.target.value)} 
          onKeyDown={e => e.key === 'Enter' && run()}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            border: '3px solid #000',
            borderRadius: 8,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.9rem',
            color: '#000',
            background: '#fff',
            outline: 'none',
            transition: 'all 0.15s',
            boxShadow: '2px 2px 0 #000',
          }}
        />
        <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#555' }}>Examples:</span>
          {[
            'https://picsum.photos/seed/cat/400/300',
            'https://picsum.photos/seed/city/400/300',
            'https://picsum.photos/seed/nature/400/300'
          ].map((s, i) => (
            <button
              key={i}
              onClick={() => setUrl(s)}
              style={{
                background: url === s ? '#FFD700' : '#000',
                color: url === s ? '#000' : '#FFD700',
                border: '2px solid #000',
                borderRadius: 6,
                padding: '6px 14px',
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '0.75rem',
                cursor: 'pointer',
                boxShadow: url === s ? '4px 4px 0 #000' : '2px 2px 0 #FFD700',
                transform: url === s ? 'translate(-2px, -2px)' : 'none',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                if (url !== s) {
                  e.currentTarget.style.background = '#FFD700'
                  e.currentTarget.style.color = '#000'
                  e.currentTarget.style.transform = 'translate(-2px, -2px)'
                  e.currentTarget.style.boxShadow = '4px 4px 0 #000'
                }
              }}
              onMouseLeave={e => {
                if (url !== s) {
                  e.currentTarget.style.background = '#000'
                  e.currentTarget.style.color = '#FFD700'
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = '2px 2px 0 #FFD700'
                }
              }}
            >
              Sample {i + 1}
            </button>
          ))}
        </div>

        {url.trim() && (
          <div style={{ marginTop: '1.25rem' }}>
            <label style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '0.75rem',
              color: '#555',
              display: 'block',
              marginBottom: '0.5rem',
            }}>Live Preview</label>
            <div style={{
              width: '100%',
              maxWidth: 300,
              aspectRatio: '16/9',
              background: '#f0f0f0',
              border: '2px dashed #ccc',
              borderRadius: 8,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={url} 
                alt="preview" 
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.parentElement.innerHTML = '<div style="color: #FF2079; font-size: 0.75rem; font-weight: 600; padding: 1rem; text-align: center;">Invalid Image URL</div>'
                }}
              />
            </div>
          </div>
        )}

        <label style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: '0.8rem',
          color: '#000',
          display: 'block',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>Select Effect</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.5rem' }}>
          {EFFECTS.map(ef => (
            <button 
              key={ef.value} 
              onClick={() => setEffect(ef.value)}
              style={{
                background: effect === ef.value ? '#FFD700' : '#fff',
                border: '3px solid #000',
                borderRadius: 8,
                padding: '0.65rem',
                cursor: 'pointer',
                boxShadow: effect === ef.value ? '3px 3px 0 #000' : '2px 2px 0 #000',
                transform: effect === ef.value ? 'translate(-2px,-2px)' : 'none',
                transition: 'all 0.15s',
                textAlign: 'left',
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#000' }}>{ef.label}</div>
              <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: 500 }}>{ef.desc}</div>
            </button>
          ))}
        </div>

        <button 
          onClick={run} 
          disabled={!url.trim() || status === 'loading'}
          style={{
            marginTop: '1.5rem',
            width: '100%',
            padding: '0.85rem',
            background: url.trim() && status !== 'loading' ? '#FFD700' : '#ddd',
            color: '#000',
            border: '3px solid #000',
            borderRadius: 8,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 900,
            fontSize: '0.95rem',
            cursor: url.trim() && status !== 'loading' ? 'pointer' : 'not-allowed',
            boxShadow: '4px 4px 0 #000',
            transition: 'all 0.15s',
            opacity: url.trim() && status !== 'loading' ? 1 : 0.5,
          }}
        >
          {status === 'loading' ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                style={{
                  width: 20,
                  height: 20,
                  border: '2px solid #000',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                }}
              />
              Processing...
            </span>
          ) : '▶ Run API'}
        </button>
      </div>

      <AnimatePresence>
        {status === 'success' && result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              background: '#fff',
              border: '3px solid #39FF14',
              borderRadius: 12,
              boxShadow: '5px 5px 0 #39FF14',
              padding: '1.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 900,
                fontSize: '0.85rem',
                background: '#39FF14',
                padding: '4px 12px',
                borderRadius: 4,
                border: '2px solid #000',
              }}>
                ✓ Success
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={copyUrl}
                  style={{
                    background: '#000',
                    color: '#FFD700',
                    border: '2px solid #000',
                    borderRadius: 6,
                    padding: '6px 14px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    boxShadow: '2px 2px 0 #FFD700',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-1px, -1px)'
                    e.currentTarget.style.boxShadow = '4px 4px 0 #FFD700'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'none'
                    e.currentTarget.style.boxShadow = '2px 2px 0 #FFD700'
                  }}
                >
                  {copied ? '✓ Copied!' : 'Copy URL'}
                </button>
                <button
                  onClick={download}
                  style={{
                    background: '#000',
                    color: '#FFD700',
                    border: '2px solid #000',
                    borderRadius: 6,
                    padding: '6px 14px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    boxShadow: '2px 2px 0 #FFD700',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-1px, -1px)'
                    e.currentTarget.style.boxShadow = '4px 4px 0 #FFD700'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'none'
                    e.currentTarget.style.boxShadow = '2px 2px 0 #FFD700'
                  }}
                >
                  Download
                </button>
              </div>
            </div>
            <div style={{
              background: '#f5f5f5',
              border: '2px solid #ddd',
              borderRadius: 8,
              padding: '0.75rem',
              marginBottom: '1rem',
            }}>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.7rem', fontWeight: 600, color: '#555', marginBottom: 4 }}>
                Request URL
              </div>
              <code style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.75rem',
                color: '#000',
                wordBreak: 'break-all',
              }}>{result}</code>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '1rem', alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#555', marginBottom: '0.5rem' }}>Original</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={url} 
                  alt="original" 
                  style={{ width: '100%', borderRadius: 8, border: '2px solid #ddd', maxHeight: 200, objectFit: 'contain', background: '#f0f0f0' }} 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.parentElement.innerHTML += '<div style="color: #FF2079; font-size: 0.7rem; font-weight: 600;">Image Failed to Load</div>'
                  }}
                />
              </div>
              <span style={{ fontSize: '1.5rem' }}>→</span>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#555', marginBottom: '0.5rem' }}>Output</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={result} 
                  alt="result" 
                  style={{ width: '100%', borderRadius: 8, border: '2px solid #ddd', maxHeight: 200, objectFit: 'contain', background: '#f0f0f0' }} 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.parentElement.innerHTML += '<div style="color: #FF2079; font-size: 0.7rem; font-weight: 600;">Processing Error</div>'
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {status === 'error' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: '#fff',
            border: '3px solid #FF2079',
            borderRadius: 12,
            padding: '1rem 1.5rem',
            marginBottom: '1.5rem',
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            color: '#FF2079',
            boxShadow: '4px 4px 0 #FF2079',
          }}
        >
          ⚠️ {error}
        </motion.div>
      )}

      <div style={{
        background: '#fff',
        border: '3px solid #000',
        borderRadius: 12,
        boxShadow: '4px 4px 0 #000',
        padding: '1.5rem',
      }}>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 900, fontSize: '1rem', color: '#000', marginBottom: '1rem' }}>
          📋 Parameters
        </h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Space Grotesk', sans-serif" }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid #000', fontSize: '0.8rem', fontWeight: 700 }}>Parameter</th>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid #000', fontSize: '0.8rem', fontWeight: 700 }}>Type</th>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid #000', fontSize: '0.8rem', fontWeight: 700 }}>Required</th>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid #000', fontSize: '0.8rem', fontWeight: 700 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}><code style={{ color: '#000' }}>url</code></td>
              <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}>string</td>
              <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}>✓</td>
              <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}>Public image URL</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem' }}><code style={{ color: '#000' }}>effect</code></td>
              <td style={{ padding: '0.5rem' }}>string</td>
              <td style={{ padding: '0.5rem' }}>–</td>
              <td style={{ padding: '0.5rem' }}>Default: <code style={{ color: '#000' }}>grayscale</code></td>
            </tr>
          </tbody>
        </table>
        <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {EFFECTS.map(e => (
            <span key={e.value} style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.75rem',
              background: '#FFD700',
              border: '2px solid #000',
              borderRadius: 4,
              padding: '2px 8px',
              color: '#000',
            }}>
              <code style={{ fontWeight: 700 }}>{e.value}</code> — {e.desc}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}

// Overlay Tab
function OverlayTab() {
  const [selOv, setSelOv] = useState(OVERLAYS[0])
  const [ovUrls, setOvUrls] = useState({})
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const selectOv = useCallback((ov) => {
    setSelOv(ov)
    setOvUrls({})
    setResult(null)
    setStatus('idle')
    setError('')
  }, [])

  const setUrl = useCallback((param, val) => {
    setOvUrls(prev => ({ ...prev, [param]: val }))
    setResult(null)
    setStatus('idle')
    setError('')
  }, [])

  const allFilled = selOv.params.every((p, i) => selOv.inputs[i].optional ? true : !!ovUrls[p]?.trim())

  const run = useCallback(() => {
    if (!allFilled) return
    
    setStatus('loading')
    setResult(null)
    setError('')
    
    const qs = selOv.params
      .filter(p => ovUrls[p]?.trim())
      .map(p => `${p}=${encodeURIComponent(ovUrls[p].trim())}`)
      .join('&')
    const apiUrl = `${BASE_URL}${selOv.endpoint}?${qs}`
    
    const img = new Image()
    const timeout = setTimeout(() => {
      setError('Request timeout. The images might be too large or the server is slow.')
      setStatus('error')
    }, 15000)
    
    img.onload = () => {
      clearTimeout(timeout)
      setResult(apiUrl)
      setStatus('success')
    }
    
    img.onerror = () => {
      clearTimeout(timeout)
      setError('Failed to process. Make sure all URLs are valid and publicly accessible.')
      setStatus('error')
    }
    
    img.src = apiUrl
  }, [selOv, ovUrls, allFilled])

  const filledUrls = selOv.params.filter((p, i) => (!selOv.inputs[i].type || selOv.inputs[i].type === 'url') && ovUrls[p]?.trim()).map(p => ovUrls[p])

  const copyUrl = useCallback(() => {
    if (!result) return
    navigator.clipboard.writeText(result).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [result])

  const download = useCallback(() => {
    if (!result) return
    const a = document.createElement('a')
    a.href = result
    a.download = `overlay_${selOv.label}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }, [result, selOv])

  return (
    <>
      <div style={{
        background: '#fff',
        border: '3px solid #000',
        borderRadius: 10,
        padding: '0.75rem 1.25rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.85rem',
        boxShadow: '3px 3px 0 #000',
      }}>
        <span style={{
          background: '#000',
          color: '#FFD700',
          padding: '2px 8px',
          borderRadius: 4,
          fontSize: '0.7rem',
          fontWeight: 700,
        }}>GET</span>
        <code style={{ color: '#000' }}>
          {selOv.endpoint}?{selOv.params.filter((p, i) => !selOv.inputs[i].optional).map(p => `${p}={URL}`).join('&')}
        </code>
      </div>

      <div style={{
        background: '#fff',
        border: '3px solid #000',
        borderRadius: 12,
        boxShadow: '5px 5px 0 #000',
        padding: '1.5rem',
        marginBottom: '1.5rem',
      }}>
        <label style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: '0.8rem',
          color: '#000',
          display: 'block',
          marginBottom: '0.5rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>Select Template</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.5rem' }}>
          {OVERLAYS.map(ov => (
            <button 
              key={ov.value} 
              onClick={() => selectOv(ov)}
              style={{
                background: selOv.value === ov.value ? '#FFD700' : '#fff',
                border: '3px solid #000',
                borderRadius: 8,
                padding: '0.65rem',
                cursor: 'pointer',
                boxShadow: selOv.value === ov.value ? '3px 3px 0 #000' : '2px 2px 0 #000',
                transform: selOv.value === ov.value ? 'translate(-2px,-2px)' : 'none',
                transition: 'all 0.15s',
                textAlign: 'left',
                fontFamily: "'Space Grotesk', sans-serif",
                color: '#000',
              }}
            >
              <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                {ov.label}
                {ov.mode === 'dual' && <span style={{ 
                  fontSize: '0.6rem', 
                  background: '#000', 
                  color: '#FFD700', 
                  padding: '2px 6px', 
                  borderRadius: 4, 
                  marginLeft: 6 
                }}>2 Photos</span>}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: 500 }}>{ov.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div style={{
        background: '#fff',
        border: '3px solid #000',
        borderRadius: 12,
        boxShadow: '5px 5px 0 #000',
        padding: '1.5rem',
        marginBottom: '1.5rem',
      }}>
        <div style={{
          background: '#000',
          color: '#FFD700',
          border: '2px solid #000',
          borderRadius: 8,
          padding: '0.75rem 1rem',
          marginBottom: '1rem',
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '0.85rem',
          fontWeight: 700,
        }}>
          📐 Template: <strong>{selOv.label}</strong>
          {selOv.mode === 'dual' && <span style={{ 
            fontSize: '0.65rem', 
            background: '#FFD700', 
            color: '#000', 
            padding: '2px 6px', 
            borderRadius: 4, 
            marginLeft: 8 
          }}>2 Images</span>}
          <div style={{ fontSize: '0.7rem', fontWeight: 500, marginTop: 4, opacity: 0.8 }}>{selOv.note}</div>
        </div>

        {selOv.inputs.map((inp, i) => {
          const param = selOv.params[i]
          return (
            <div key={param} style={{ marginTop: i > 0 ? '1.25rem' : 0 }}>
              <label style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '0.8rem',
                color: '#000',
                display: 'block',
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>{inp.label}</label>
              <input 
                type={inp.type || "url"} 
                placeholder={inp.placeholder}
                value={ovUrls[param] || ''} 
                onChange={e => setUrl(param, e.target.value)}
                onKeyDown={e => e.key === 'Enter' && run()}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '3px solid #000',
                  borderRadius: 8,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '0.9rem',
                  color: '#000',
                  background: '#fff',
                  outline: 'none',
                  transition: 'all 0.15s',
                  boxShadow: '2px 2px 0 #000',
                }}
              />
              {(!inp.type || inp.type === 'url') && (
                <>
                  <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#555' }}>Examples:</span>
                    {SAMPLES.map((s, si) => (
                      <button 
                        key={si} 
                        onClick={() => setUrl(param, s)}
                        style={{
                          background: ovUrls[param] === s ? '#FFD700' : '#000',
                          color: ovUrls[param] === s ? '#000' : '#FFD700',
                          border: '2px solid #000',
                          borderRadius: 6,
                          padding: '6px 14px',
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          boxShadow: ovUrls[param] === s ? '4px 4px 0 #000' : '2px 2px 0 #FFD700',
                          transform: ovUrls[param] === s ? 'translate(-2px, -2px)' : 'none',
                          transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => {
                          if (ovUrls[param] !== s) {
                            e.currentTarget.style.background = '#FFD700'
                            e.currentTarget.style.color = '#000'
                            e.currentTarget.style.transform = 'translate(-2px, -2px)'
                            e.currentTarget.style.boxShadow = '4px 4px 0 #000'
                          }
                        }}
                        onMouseLeave={e => {
                          if (ovUrls[param] !== s) {
                            e.currentTarget.style.background = '#000'
                            e.currentTarget.style.color = '#FFD700'
                            e.currentTarget.style.transform = 'none'
                            e.currentTarget.style.boxShadow = '2px 2px 0 #FFD700'
                          }
                        }}
                      >
                        Avatar {si + 1}
                      </button>
                    ))}
                  </div>

                  {ovUrls[param]?.trim() && (
                    <div style={{ marginTop: '0.75rem' }}>
                      <div style={{
                        width: 60,
                        height: 60,
                        background: '#f0f0f0',
                        border: '2px solid #000',
                        borderRadius: 8,
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative'
                      }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={ovUrls[param]} 
                          alt="preview" 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            e.currentTarget.parentElement.innerHTML = '<div style="color: #FF2079; font-size: 0.6rem; font-weight: 700; text-align: center;">Error</div>'
                          }}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )
        })}

        <button 
          onClick={run} 
          disabled={!allFilled || status === 'loading'}
          style={{
            marginTop: '1.5rem',
            width: '100%',
            padding: '0.85rem',
            background: allFilled && status !== 'loading' ? '#FFD700' : '#ddd',
            color: '#000',
            border: '3px solid #000',
            borderRadius: 8,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 900,
            fontSize: '0.95rem',
            cursor: allFilled && status !== 'loading' ? 'pointer' : 'not-allowed',
            boxShadow: '4px 4px 0 #000',
            transition: 'all 0.15s',
            opacity: allFilled && status !== 'loading' ? 1 : 0.5,
          }}
        >
          {status === 'loading' ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                style={{
                  width: 20,
                  height: 20,
                  border: '2px solid #000',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                }}
              />
              Processing...
            </span>
          ) : '▶ Generate Image'}
        </button>
      </div>

      <AnimatePresence>
        {status === 'success' && result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              background: '#fff',
              border: '3px solid #39FF14',
              borderRadius: 12,
              boxShadow: '5px 5px 0 #39FF14',
              padding: '1.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 900,
                fontSize: '0.85rem',
                background: '#39FF14',
                padding: '4px 12px',
                borderRadius: 4,
                border: '2px solid #000',
              }}>
                ✓ Success
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={copyUrl}
                  style={{
                    background: '#000',
                    color: '#FFD700',
                    border: '2px solid #000',
                    borderRadius: 6,
                    padding: '6px 14px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    boxShadow: '2px 2px 0 #FFD700',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-1px, -1px)'
                    e.currentTarget.style.boxShadow = '4px 4px 0 #FFD700'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'none'
                    e.currentTarget.style.boxShadow = '2px 2px 0 #FFD700'
                  }}
                >
                  {copied ? '✓ Copied!' : 'Copy URL'}
                </button>
                <button
                  onClick={download}
                  style={{
                    background: '#000',
                    color: '#FFD700',
                    border: '2px solid #000',
                    borderRadius: 6,
                    padding: '6px 14px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    boxShadow: '2px 2px 0 #FFD700',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-1px, -1px)'
                    e.currentTarget.style.boxShadow = '4px 4px 0 #FFD700'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'none'
                    e.currentTarget.style.boxShadow = '2px 2px 0 #FFD700'
                  }}
                >
                  Download
                </button>
              </div>
            </div>
            <div style={{
              background: '#f5f5f5',
              border: '2px solid #ddd',
              borderRadius: 8,
              padding: '0.75rem',
              marginBottom: '1rem',
            }}>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.7rem', fontWeight: 600, color: '#555', marginBottom: 4 }}>
                Request URL
              </div>
              <code style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.75rem',
                color: '#000',
                wordBreak: 'break-all',
              }}>{result}</code>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
              {filledUrls.map((u, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#555', marginBottom: '0.5rem' }}>
                    Input {i + 1}
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={u} 
                    alt={`input-${i}`} 
                    style={{ width: 150, height: 150, borderRadius: 8, border: '2px solid #ddd', objectFit: 'cover' }} 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                      e.currentTarget.parentElement.innerHTML += '<div style="color: #FF2079; font-size: 0.7rem; font-weight: 600;">Failed</div>'
                    }}
                  />
                </div>
              ))}
              <span style={{ fontSize: '1.5rem' }}>→</span>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#555', marginBottom: '0.5rem' }}>
                  Output
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={result} 
                  alt="result" 
                  style={{ maxWidth: '100%', maxHeight: 300, width: 'auto', borderRadius: 8, border: '2px solid #ddd', objectFit: 'contain' }} 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.parentElement.innerHTML += '<div style="color: #FF2079; font-size: 0.7rem; font-weight: 600;">Error</div>'
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {status === 'error' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: '#fff',
            border: '3px solid #FF2079',
            borderRadius: 12,
            padding: '1rem 1.5rem',
            marginBottom: '1.5rem',
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            color: '#FF2079',
            boxShadow: '4px 4px 0 #FF2079',
          }}
        >
          ⚠️ {error}
        </motion.div>
      )}

      <div style={{
        background: '#fff',
        border: '3px solid #000',
        borderRadius: 12,
        boxShadow: '4px 4px 0 #000',
        padding: '1.5rem',
      }}>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 900, fontSize: '1rem', color: '#000', marginBottom: '1rem' }}>
          📋 Parameters — {selOv.label}
        </h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Space Grotesk', sans-serif" }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid #000', fontSize: '0.8rem', fontWeight: 700 }}>Parameter</th>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid #000', fontSize: '0.8rem', fontWeight: 700 }}>Type</th>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid #000', fontSize: '0.8rem', fontWeight: 700 }}>Required</th>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '2px solid #000', fontSize: '0.8rem', fontWeight: 700 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {selOv.params.map((p, i) => (
              <tr key={p}>
                <td style={{ padding: '0.5rem', borderBottom: i < selOv.params.length - 1 ? '1px solid #ddd' : 'none' }}>
                  <code style={{ color: '#000' }}>{p}</code>
                </td>
                <td style={{ padding: '0.5rem', borderBottom: i < selOv.params.length - 1 ? '1px solid #ddd' : 'none' }}>{selOv.inputs[i].type || 'string'}</td>
                <td style={{ padding: '0.5rem', borderBottom: i < selOv.params.length - 1 ? '1px solid #ddd' : 'none' }}>{selOv.inputs[i].optional ? '–' : '✓'}</td>
                <td style={{ padding: '0.5rem', borderBottom: i < selOv.params.length - 1 ? '1px solid #ddd' : 'none' }}>
                  {selOv.inputs[i]?.label}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// Main Page Component
export default function Tester() {
  const [tab, setTab] = useState('simple')

  return (
    <>
      <Head>
        <title>Tester — TwaryAPI</title>
        <meta name="description" content="Test all TwaryAPI endpoints directly from browser" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      

      <NavBar />
      
      <main>
        <Ticker />

        <section style={{ 
          maxWidth: 1100, 
          margin: '0 auto', 
          padding: 'clamp(3rem,10vw,5rem) 1.5rem 2.5rem',
          textAlign: 'center',
        }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              animate={{ rotate: [0, -2, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              style={{
                display: 'inline-block',
                background: '#000', 
                color: '#cffc5b',
                fontWeight: 900, 
                fontSize: '0.75rem', 
                letterSpacing: '0.12em',
                padding: '4px 14px', 
                border: '2px solid #000', 
                borderRadius: 4,
                marginBottom: '1rem',
              }}
            >
              🧪 API TESTER
            </motion.span>

            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(2rem, 8vw, 4rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.04em',
              color: '#000',
              marginBottom: '1rem',
            }}>
              Try the API
              <span style={{
                display: 'inline-block',
                background: '#f61ca6', 
                color: '#fff',
                border: '3px solid #000',
                borderRadius: 8, 
                padding: '0 12px',
                boxShadow: '4px 4px 0 #000',
                transform: 'rotate(-1deg)',
                marginLeft: '0.5rem',
              }}>Live</span>
            </h1>

            {/* Mascot Pixie 6 */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="tester-mascot"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pixie/pix6.png" alt="pixie mascot" style={{ width: '100%' }} />
            </motion.div>

            <p style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: 'clamp(0.9rem, 3vw, 1.1rem)',
              color: '#555',
              maxWidth: 500,
              margin: '0 auto',
              lineHeight: 1.6,
            }}>
              Test all endpoints directly from your browser. No setup required.
            </p>
          </motion.div>
        </section>

        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', gap: 0, marginBottom: '1.5rem' }}>
            <button 
              className={`tab-btn${tab === 'simple' ? ' tab-active' : ''}`}
              onClick={() => setTab('simple')}
            >
              ⚡ Simple Endpoint
            </button>
            <button 
              className={`tab-btn${tab === 'effect' ? ' tab-active' : ''}`}
              onClick={() => setTab('effect')}
            >
              🎨 Image Effect
            </button>
            <button 
              className={`tab-btn${tab === 'overlay' ? ' tab-active' : ''}`}
              onClick={() => setTab('overlay')}
            >
              🖼️ Avatar Overlay
            </button>
          </div>
        </section>

        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {tab === 'simple' && <SimpleTab />}
              {tab === 'effect' && <EffectTab />}
              {tab === 'overlay' && <OverlayTab />}
            </motion.div>
          </AnimatePresence>
        </section>

        <div className="mascot-container">
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 5,
              ease: "easeInOut"
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/pixie/pix2.png" 
              alt="pixie mascot" 
              style={{ width: 120, filter: 'drop-shadow(5px 5px 0 #000)' }} 
            />
          </motion.div>
        </div>

        <Footer />
      </main>
    </>
  )
}