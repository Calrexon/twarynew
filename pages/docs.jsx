import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'

const ENDPOINTS = [
  {
    id: 'bible',
    method: 'GET',
    path: '/api/bible',
    desc: 'Returns a random Biblical / Christian inspirational quote',
    category: 'Text & Quotes',
    params: [
      { name: 'count', type: 'integer', required: false, default: '1', desc: 'Number of quotes to return' }
    ],
    responseSchema: `"data": {
  "author": string   // e.g. "Yesaya 41:10"
  "quotes": string   // the quote text
}`,
    exampleRequest: `curl "https://apitwary.vercel.app/api/bible"`,
    exampleResponse: `{
  "status": 200,
  "end_point": "/api/bible",
  "method": "GET",
  "data": {
    "author": "Yesaya 41:10",
    "quotes": "Janganlah takut, sebab Aku menyertai engkau..."
  }
}`
  },
  {
    id: 'gombal',
    method: 'GET',
    path: '/api/gombal',
    desc: 'Returns a random Indonesian pick-up line (gombal) — cheesy romantic one-liners',
    category: 'Text & Quotes',
    params: [
      { name: 'count', type: 'integer', required: false, default: '1', desc: 'Number of lines to return' }
    ],
    responseSchema: `"data": {
  "gombal_wrd": string   // the pick-up line text
}`,
    exampleRequest: `curl "https://apitwary.vercel.app/api/gombal"`,
    exampleResponse: `{
  "status": 200,
  "end_point": "/api/gombal",
  "method": "GET",
  "data": {
    "gombal_wrd": "Hari minggu itu weekend, tapi kalau cinta aku ke kamu tuh will never end."
  }
}`
  },
  {
    id: 'jokereceh',
    method: 'GET',
    path: '/api/jokereceh',
    desc: 'Returns a random Indonesian "receh" joke — corny, pun-style humor',
    category: 'Text & Quotes',
    params: [
      { name: 'count', type: 'integer', required: false, default: '1', desc: 'Number of jokes to return' }
    ],
    responseSchema: `"data": {
  "jokerecehl": string   // the joke text
}`,
    exampleRequest: `curl "https://apitwary.vercel.app/api/jokereceh"`,
    exampleResponse: `{
  "status": 200,
  "end_point": "/api/jokereceh",
  "method": "GET",
  "data": {
    "jokerecehl": "Barusan saya ke apotek beli obat tidur, pas pulang saya bawa nya pelan pelan, takut obatnya bangun xixixi"
  }
}`
  },
  {
    id: 'jomokimg',
    method: 'GET',
    path: '/api/jomokimg',
    desc: 'Returns a random GIF/meme image URL from Tenor',
    category: 'Fun / Media',
    params: [
      { name: 'count', type: 'integer', required: false, default: '1', desc: 'Number of image URLs to return' }
    ],
    responseSchema: `"data": {
  "image_url": string   // direct GIF or image URL
}`,
    exampleRequest: `curl "https://apitwary.vercel.app/api/jomokimg"`,
    exampleResponse: `{
  "status": 200,
  "end_point": "/api/jomokimg",
  "method": "GET",
  "data": {
    "image_url": "https://tenor.com/bgD33VDFqZ9.gif"
  }
}`
  },
  {
    id: 'imgmanip',
    method: 'GET',
    path: '/api/imgmanip',
    desc: 'Apply a visual effect to any remote image · Returns image/png',
    category: 'Image Manipulation',
    params: [
      { name: 'url', type: 'string (URL)', required: true, default: '—', desc: 'URL of the image to process' },
      { name: 'effect', type: 'string', required: false, default: 'grayscale', desc: 'Effect to apply (see below)' }
    ],
    effects: ['grayscale', 'blur', 'flip', 'flop', 'negate', 'sepia', 'rotate90', 'rotate180', 'pixelate'],
    exampleRequest: `curl "https://apitwary.vercel.app/api/imgmanip?url=https://example.com/photo.jpg&effect=sepia" \\
  --output result.png`,
    exampleResponse: `{
  "status": 400,
  "error": "Missing required query param: url",
  "available_effects": ["grayscale", "blur", ...]
}`
  },
  {
    id: 'crush',
    method: 'GET',
    path: '/api/imagemanip/crush',
    desc: 'Places two avatars onto a "crush" meme template · Canvas: 600×873 px',
    category: 'Image Overlays',
    params: [
      { name: 'avatar', type: 'string (URL)', required: true, default: '—', desc: "Main user's avatar (shown in the circle)" },
      { name: 'target', type: 'string (URL)', required: true, default: '—', desc: "Crush's image (shown on main panel)" }
    ],
    exampleRequest: `curl "https://apitwary.vercel.app/api/imagemanip/crush?avatar=https://example.com/me.png&target=https://example.com/crush.png" \\
  --output crush.png`
  },
  {
    id: 'garbage',
    method: 'GET',
    path: '/api/imagemanip/garbage',
    desc: 'Places an avatar into a "garbage" meme template · Canvas: 600×600 px',
    category: 'Image Overlays',
    params: [
      { name: 'avatar', type: 'string (URL)', required: true, default: '—', desc: 'URL of the avatar image' }
    ],
    exampleRequest: `curl "https://apitwary.vercel.app/api/imagemanip/garbage?avatar=https://example.com/avatar.png" \\
  --output garbage.png`
  },
  {
    id: 'hug',
    method: 'GET',
    path: '/api/imagemanip/hug',
    desc: 'Two avatars in circular frames on a hug template · Canvas: 250×232 px',
    category: 'Image Overlays',
    params: [
      { name: 'avatar', type: 'string (URL)', required: true, default: '—', desc: "First person's avatar (left circle)" },
      { name: 'target', type: 'string (URL)', required: true, default: '—', desc: "Second person's avatar (right circle)" }
    ],
    exampleRequest: `curl "https://apitwary.vercel.app/api/imagemanip/hug?avatar=https://example.com/me.png&target=https://example.com/friend.png" \\
  --output hug.png`
  },
  {
    id: 'kitabestie',
    method: 'GET',
    path: '/api/imagemanip/kitabestie',
    desc: '"Kita bestie" friendship template with two circular frames · Canvas: 736×752 px',
    category: 'Image Overlays',
    params: [
      { name: 'avatar', type: 'string (URL)', required: true, default: '—', desc: "First person's avatar (left circle)" },
      { name: 'target', type: 'string (URL)', required: true, default: '—', desc: "Second person's avatar (right circle)" }
    ],
    exampleRequest: `curl "https://apitwary.vercel.app/api/imagemanip/kitabestie?avatar=https://example.com/me.png&target=https://example.com/bestie.png" \\
  --output kitabestie.png`
  },
  {
    id: 'werebestie',
    method: 'GET',
    path: '/api/imagemanip/werebestie',
    desc: 'Alternative "we\'re bestie" template artwork · Canvas: 736×752 px',
    category: 'Image Overlays',
    params: [
      { name: 'avatar', type: 'string (URL)', required: true, default: '—', desc: "First person's avatar (left circle)" },
      { name: 'target', type: 'string (URL)', required: true, default: '—', desc: "Second person's avatar (right circle)" }
    ],
    exampleRequest: `curl "https://apitwary.vercel.app/api/imagemanip/werebestie?avatar=https://example.com/me.png&target=https://example.com/bestie.png" \\
  --output werebestie.png`
  },
  {
    id: 'ship',
    method: 'GET',
    path: '/api/imagemanip/ship',
    desc: 'Composites two avatars on a "ship" template with optional love percentage · Canvas: 752×752 px',
    category: 'Image Overlays',
    params: [
      { name: 'avatar', type: 'string (URL)', required: true, default: '—', desc: "First person's avatar (left circle)" },
      { name: 'target', type: 'string (URL)', required: true, default: '—', desc: "Second person's avatar (right circle)" },
      { name: 'percentage', type: 'string', required: false, default: '—', desc: 'Love percentage (1–100), "random", or omit to hide' }
    ],
    exampleRequest: `curl "https://apitwary.vercel.app/api/imagemanip/ship?avatar=https://example.com/a.png&target=https://example.com/b.png&percentage=80" \\
  --output ship.png`
  }
]

const SIDEBAR_ITEMS = [
  { label: 'Getting Started', id: 'overview', color: '#7c6fef' },
  { label: 'Error Handling', id: 'errors', color: '#f87171' },
  { label: 'Notes & Tips', id: 'notes', color: '#fbbf24' },
]

const SIDEBAR_ENDPOINTS = [
  { label: '/api/bible', id: 'bible', color: '#7c6fef' },
  { label: '/api/gombal', id: 'gombal', color: '#f472b6' },
  { label: '/api/jokereceh', id: 'jokereceh', color: '#f97316' },
  { label: '/api/jomokimg', id: 'jomokimg', color: '#5eead4' },
  { label: '/api/imgmanip', id: 'imgmanip', color: '#5eead4' },
  { label: '/api/imagemanip/crush', id: 'crush', color: '#f472b6' },
  { label: '/api/imagemanip/garbage', id: 'garbage', color: '#f97316' },
  { label: '/api/imagemanip/hug', id: 'hug', color: '#f472b6' },
  { label: '/api/imagemanip/kitabestie', id: 'kitabestie', color: '#7c6fef' },
  { label: '/api/imagemanip/werebestie', id: 'werebestie', color: '#5eead4' },
  { label: '/api/imagemanip/ship', id: 'ship', color: '#f472b6' },
]

export default function Docs() {
  const [activeSection, setActiveSection] = useState('overview')
  const [copiedBaseUrl, setCopiedBaseUrl] = useState(false)
  const [openEndpoints, setOpenEndpoints] = useState({})

  const toggleEndpoint = (id) => {
    setOpenEndpoints(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(id)
      if (ENDPOINTS.find(ep => ep.id === id)) {
        setOpenEndpoints(prev => ({ ...prev, [id]: true }))
      }
    }
  }

  const copyBaseUrl = async () => {
    try {
      await navigator.clipboard.writeText('https://apitwary.vercel.app')
      setCopiedBaseUrl(true)
      setTimeout(() => setCopiedBaseUrl(false), 2000)
    } catch (err) {
      console.log('Copy failed:', err)
    }
  }

  const copyCode = async (code, btnId) => {
    try {
      await navigator.clipboard.writeText(code)
      const btn = document.getElementById(btnId)
      if (btn) {
        btn.textContent = 'copied ✓'
        btn.style.color = '#4ade80'
        setTimeout(() => {
          btn.textContent = 'copy'
          btn.style.color = ''
        }, 2000)
      }
    } catch (err) {
      console.log('Copy failed:', err)
    }
  }

  return (
    <>
      <NavBar />
      
      <main style={{ background: '#fff', minHeight: '100vh' }}>
        <style jsx global>{`
          .docs-page {
            background: #fff;
            font-family: 'Space Grotesk', 'DM Sans', sans-serif;
            font-size: 15px;
            line-height: 1.7;
            color: #000;
          }

          .docs-layout {
            display: grid;
            grid-template-columns: 240px 1fr;
            min-height: calc(100vh - 60px);
            max-width: 1300px;
            margin: 0 auto;
          }

          /* ── SIDEBAR ── */
          .docs-sidebar {
            border-right: 3px solid #000;
            padding: 2rem 1.5rem;
            position: sticky;
            top: 60px;
            height: calc(100vh - 60px);
            overflow-y: auto;
            background: #fff;
            scrollbar-width: thin;
            scrollbar-color: #000 transparent;
          }

          .sidebar-group {
            margin-bottom: 1.5rem;
          }

          .sidebar-label {
            font-size: 10px;
            font-family: 'Space Mono', monospace;
            font-weight: 700;
            letter-spacing: 1.5px;
            color: #666;
            text-transform: uppercase;
            margin-bottom: 0.5rem;
            padding: 0 0.5rem;
          }

          .sidebar-link {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 10px;
            border-radius: 8px;
            font-size: 13.5px;
            color: #555;
            text-decoration: none;
            transition: all 0.15s;
            cursor: pointer;
            border: 2px solid transparent;
            background: none;
            width: 100%;
            text-align: left;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 500;
          }

          .sidebar-link:hover { 
            background: #f5f5f5; 
            color: #000;
            border-color: #ddd;
          }
          
          .sidebar-link.active { 
            background: #cffc5b; 
            color: #000; 
            font-weight: 700;
            border-color: #000;
            box-shadow: 3px 3px 0 #000;
          }

          .sidebar-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            flex-shrink: 0;
            border: 1px solid #000;
          }

          /* ── MAIN CONTENT ── */
          .docs-main {
            padding: 3rem 4rem;
            max-width: 900px;
            background: #fff;
          }

          /* ── BADGES ── */
          .badge {
            font-size: 11px;
            font-family: 'Space Mono', monospace;
            padding: 3px 10px;
            border-radius: 6px;
            font-weight: 600;
            letter-spacing: 0.3px;
            border: 2px solid #000;
            display: inline-block;
          }
          .badge-green { background: #cffc5b; color: #000; }
          .badge-purple { background: #e0d5ff; color: #000; }
          .badge-teal { background: #b3f0e8; color: #000; }
          .badge-orange { background: #ffd4b8; color: #000; }
          .badge-pink { background: #ffd4e8; color: #000; }

          /* ── HERO ── */
          .hero-eyebrow {
            font-family: 'Space Mono', monospace;
            font-size: 12px;
            color: #f61ca6;
            letter-spacing: 2px;
            text-transform: uppercase;
            margin-bottom: 1rem;
            font-weight: 700;
          }

          h1 {
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 900;
            font-size: 52px;
            line-height: 1.05;
            letter-spacing: -2px;
            margin-bottom: 1.25rem;
            color: #000;
          }

          .hero-desc {
            font-size: 17px;
            color: #444;
            max-width: 560px;
            line-height: 1.7;
            margin-bottom: 1.5rem;
            font-weight: 500;
          }

          .hero-tags {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
          }

          .base-url-box {
            margin: 2rem 0;
            background: #f9f9f9;
            border: 3px solid #000;
            border-radius: 12px;
            padding: 1rem 1.5rem;
            display: flex;
            align-items: center;
            gap: 1rem;
            box-shadow: 5px 5px 0 #cffc5b;
          }

          .base-url-label {
            font-size: 11px;
            font-family: 'Space Mono', monospace;
            color: #666;
            text-transform: uppercase;
            letter-spacing: 1px;
            white-space: nowrap;
            font-weight: 700;
          }

          .base-url-value {
            font-family: 'Space Mono', monospace;
            font-size: 14px;
            color: #000;
            font-weight: 700;
            flex: 1;
          }

          .copy-btn {
            background: #f61ca6;
            border: 2px solid #000;
            color: #fff;
            font-size: 12px;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 700;
            padding: 5px 14px;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.15s;
            white-space: nowrap;
            box-shadow: 3px 3px 0 #000;
          }
          .copy-btn:hover { 
            background: #000; 
            color: #cffc5b;
            transform: translate(-2px, -2px);
            box-shadow: 5px 5px 0 #f61ca6;
          }

          /* ── OVERVIEW TABLE ── */
          .overview-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin: 1.5rem 0;
          }

          .overview-card {
            background: #fff;
            border: 3px solid #000;
            border-radius: 12px;
            padding: 1.25rem;
            transition: all 0.2s;
            box-shadow: 4px 4px 0 #cffc5b;
          }
          .overview-card:hover { 
            transform: translate(-2px, -2px);
            box-shadow: 6px 6px 0 #f61ca6;
          }

          .overview-card-title {
            font-size: 11px;
            font-family: 'Space Mono', monospace;
            font-weight: 700;
            letter-spacing: 1px;
            text-transform: uppercase;
            margin-bottom: 0.5rem;
          }

          .overview-routes {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .overview-route {
            font-family: 'Space Mono', monospace;
            font-size: 12px;
            color: #555;
            padding: 2px 0;
            font-weight: 500;
          }

          /* ── SECTIONS ── */
          section {
            margin-bottom: 4rem;
            scroll-margin-top: 80px;
          }

          .section-eyebrow {
            font-size: 11px;
            font-family: 'Space Mono', monospace;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            margin-bottom: 0.75rem;
            display: inline-block;
            padding: 4px 12px;
            border-radius: 4px;
            border: 2px solid #000;
          }

          h2 {
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 900;
            font-size: 30px;
            letter-spacing: -0.75px;
            margin-bottom: 0.75rem;
            color: #000;
          }

          h3 {
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 700;
            font-size: 19px;
            letter-spacing: -0.3px;
            margin: 2rem 0 0.75rem;
            color: #000;
          }

          p {
            color: #444;
            margin-bottom: 0.75rem;
            font-weight: 500;
          }

          p strong {
            color: #000;
            font-weight: 700;
          }

          code {
            background: #f5f5f5;
            padding: 2px 6px;
            border-radius: 4px;
            border: 1px solid #ddd;
            font-family: 'Space Mono', monospace;
            font-size: 0.9em;
            color: #f61ca6;
          }

          /* ── ENDPOINT CARD ── */
          .endpoint {
            background: #fff;
            border: 3px solid #000;
            border-radius: 14px;
            overflow: hidden;
            margin: 1.5rem 0;
            transition: all 0.2s;
            box-shadow: 5px 5px 0 #cffc5b;
          }
          .endpoint:hover { 
            box-shadow: 7px 7px 0 #f61ca6;
            transform: translate(-2px, -2px);
          }

          .endpoint-header {
            padding: 1.25rem 1.5rem;
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            cursor: pointer;
            user-select: none;
          }

          .method-pill {
            font-family: 'Space Mono', monospace;
            font-size: 11px;
            font-weight: 700;
            padding: 4px 12px;
            border-radius: 6px;
            flex-shrink: 0;
            margin-top: 2px;
            background: #4ade80;
            color: #000;
            border: 2px solid #000;
            box-shadow: 2px 2px 0 #000;
          }

          .endpoint-path {
            font-family: 'Space Mono', monospace;
            font-size: 15px;
            font-weight: 700;
            color: #000;
            flex: 1;
          }

          .endpoint-desc {
            font-size: 13px;
            color: #555;
            margin-top: 3px;
            font-weight: 500;
          }

          .endpoint-toggle {
            color: #000;
            font-size: 18px;
            transition: transform 0.2s;
            flex-shrink: 0;
            margin-top: 2px;
            font-weight: 700;
          }
          .endpoint.open .endpoint-toggle { transform: rotate(180deg); }

          .endpoint-body {
            display: none;
            border-top: 3px solid #000;
            padding: 1.5rem;
            background: #fafafa;
          }
          .endpoint.open .endpoint-body { display: block; }

          /* ── PARAMS TABLE ── */
          .params-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13.5px;
            margin: 0.75rem 0 1.25rem;
            border: 2px solid #000;
            border-radius: 8px;
            overflow: hidden;
          }

          .params-table th {
            text-align: left;
            font-family: 'Space Mono', monospace;
            font-size: 10px;
            letter-spacing: 1.2px;
            text-transform: uppercase;
            color: #000;
            padding: 10px 12px;
            border-bottom: 2px solid #000;
            font-weight: 700;
            background: #f5f5f5;
          }

          .params-table td {
            padding: 10px 12px;
            border-bottom: 1px solid #ddd;
            vertical-align: top;
            color: #444;
            font-weight: 500;
          }

          .params-table tr:last-child td { border-bottom: none; }

          .param-name {
            font-family: 'Space Mono', monospace;
            font-size: 13px;
            color: #000;
            font-weight: 700;
          }

          .param-type {
            font-family: 'Space Mono', monospace;
            font-size: 12px;
            color: #f61ca6;
            font-weight: 600;
          }

          .param-required {
            font-size: 10px;
            padding: 3px 8px;
            border-radius: 4px;
            font-family: 'Space Mono', monospace;
            font-weight: 700;
            border: 2px solid #000;
          }
          .req-yes { background: #f97316; color: #fff; }
          .req-no { background: #ddd; color: #555; }

          /* ── CODE BLOCKS ── */
          .code-block {
            background: #0D0D0D;
            border: 3px solid #000;
            border-radius: 10px;
            overflow: hidden;
            margin: 0.75rem 0 1.25rem;
            box-shadow: 5px 5px 0 #f61ca6;
          }

          .code-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 8px 14px;
            border-bottom: 2px solid #333;
            background: #1a1a1a;
          }

          .code-lang {
            font-family: 'Space Mono', monospace;
            font-size: 11px;
            color: #999;
            letter-spacing: 0.5px;
            font-weight: 600;
          }

          .code-copy {
            background: none;
            border: 2px solid #555;
            color: #ccc;
            font-size: 11px;
            font-family: 'Space Grotesk', sans-serif;
            cursor: pointer;
            padding: 3px 10px;
            border-radius: 5px;
            transition: all 0.15s;
            font-weight: 700;
          }
          .code-copy:hover { 
            background: #cffc5b;
            color: #000;
            border-color: #cffc5b;
          }

          pre {
            padding: 1rem 1.25rem;
            overflow-x: auto;
            font-family: 'Space Mono', monospace;
            font-size: 13px;
            line-height: 1.7;
            color: #E4E4E4;
            margin: 0;
            font-weight: 400;
          }

          .tok-key { color: #79c0ff; }
          .tok-str { color: #a5d6ff; }
          .tok-num { color: #f2cc60; }
          .tok-com { color: #8b949e; font-style: italic; }

          /* ── EFFECTS GRID ── */
          .effects-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
            margin: 0.75rem 0 1.25rem;
          }

          .effect-item {
            background: #fff;
            border: 2px solid #000;
            border-radius: 8px;
            padding: 8px 12px;
            display: flex;
            align-items: center;
            gap: 8px;
            box-shadow: 3px 3px 0 #cffc5b;
          }

          .effect-name {
            font-family: 'Space Mono', monospace;
            font-size: 12px;
            color: #f61ca6;
            font-weight: 700;
          }

          .effect-desc {
            font-size: 12px;
            color: #555;
            font-weight: 500;
          }

          /* ── RESPONSE SCHEMA ── */
          .schema-tree {
            background: #0D0D0D;
            border: 3px solid #000;
            border-radius: 10px;
            padding: 1rem 1.25rem;
            font-family: 'Space Mono', monospace;
            font-size: 13px;
            line-height: 2;
            margin: 0.75rem 0 1.25rem;
            color: #E4E4E4;
            box-shadow: 5px 5px 0 #cffc5b;
          }

          .schema-tree pre {
            padding: 0;
            background: transparent;
            margin: 0;
            color: inherit;
          }

          /* ── ERRORS ── */
          .error-grid {
            display: grid;
            grid-template-columns: auto 1fr;
            gap: 0;
            background: #fff;
            border: 3px solid #000;
            border-radius: 12px;
            overflow: hidden;
            margin: 0.75rem 0;
            font-size: 13.5px;
          }

          .error-code, .error-meaning {
            padding: 10px 16px;
            border-bottom: 2px solid #ddd;
            font-weight: 500;
          }

          .error-grid .error-row:last-child .error-code,
          .error-grid .error-row:last-child .error-meaning { border-bottom: none; }

          .error-code {
            font-family: 'Space Mono', monospace;
            font-size: 13px;
            border-right: 2px solid #000;
            white-space: nowrap;
            font-weight: 700;
          }
          .e200 { color: #22c55e; }
          .e400 { color: #eab308; }
          .e405 { color: #f97316; }
          .e500 { color: #ef4444; }

          .error-meaning { color: #444; }

          /* ── TIP BOXES ── */
          .tip {
            border-radius: 10px;
            padding: 1rem 1.25rem;
            font-size: 14px;
            margin: 1rem 0;
            display: flex;
            gap: 10px;
            align-items: flex-start;
            font-weight: 500;
            border: 3px solid #000;
          }
          .tip-icon { flex-shrink: 0; font-size: 16px; margin-top: 1px; }
          .tip-info { 
            background: #f0ebff; 
            color: #000;
            box-shadow: 4px 4px 0 #7c6fef;
          }
          .tip-warn { 
            background: #fff9eb; 
            color: #000;
            box-shadow: 4px 4px 0 #fbbf24;
          }
          .tip code {
            background: rgba(0,0,0,0.1);
            color: #000;
          }

          /* ── DIVIDER ── */
          hr {
            border: none;
            border-top: 3px solid #000;
            margin: 3rem 0;
          }

          /* ── FRAMEWORK TAG ── */
          .framework-tag {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: #fff;
            border: 2px solid #000;
            color: #000;
            font-family: 'Space Mono', monospace;
            font-size: 12px;
            padding: 4px 12px;
            border-radius: 20px;
            font-weight: 600;
          }

          /* ── PIXIE MASCOT ── */
          .docs-pixie {
            position: fixed;
            bottom: 40px;
            right: 30px;
            z-index: 50;
            pointer-events: none;
          }

          .docs-pixie img {
            width: 100px;
            filter: drop-shadow(4px 4px 0 #000);
          }

          .docs-pixie-top {
            position: absolute;
            top: -0,5px;
            right: -50px;
            z-index: 0;
            pointer-events: none;
          }

          .docs-pixie-top img {
            width: 120px;
            filter: drop-shadow(3px 3px 0 #f61ca6);
          }

          /* ── SCROLLBAR ── */
          ::-webkit-scrollbar { width: 6px; height: 6px; }
          ::-webkit-scrollbar-track { background: #f5f5f5; }
          ::-webkit-scrollbar-thumb { background: #000; border-radius: 3px; }

          /* ── RESPONSIVE ── */
          @media (max-width: 900px) {
            .docs-layout { grid-template-columns: 1fr; }
            .docs-sidebar { display: none; }
            .docs-main { padding: 2rem; }
            h1 { font-size: 36px; }
            .overview-grid { grid-template-columns: 1fr; }
            .effects-grid { grid-template-columns: 1fr 1fr; }
            .docs-pixie { right: 10px; bottom: 60px; }
            .docs-pixie img { width: 60px; }
          }
        `}</style>

        <div className="docs-layout">
          {/* ── SIDEBAR ── */}
          <aside className="docs-sidebar">
            <div className="sidebar-group">
              <div className="sidebar-label">Overview</div>
              {SIDEBAR_ITEMS.map(item => (
                <button
                  key={item.id}
                  className={`sidebar-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => scrollTo(item.id)}
                >
                  <span className="sidebar-dot" style={{ background: item.color }}></span>
                  {item.label}
                </button>
              ))}
            </div>
            <div className="sidebar-group">
              <div className="sidebar-label">Endpoints</div>
              {SIDEBAR_ENDPOINTS.map(item => (
                <button
                  key={item.id}
                  className={`sidebar-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => scrollTo(item.id)}
                >
                  <span className="sidebar-dot" style={{ background: item.color }}></span>
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          {/* ── MAIN CONTENT ── */}
          <main className="docs-main" style={{ position: 'relative' }}>
            {/* Pixie top decoration */}
            <motion.div 
              className="docs-pixie-top"
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pixie/pix2.png" alt="pixie mascot" />
            </motion.div>

            {/* HERO */}
            <section id="overview">
              <div>
                <p className="hero-eyebrow">REST API · GET-only</p>
                <h1>
                  Twary API{' '}
                  <span style={{
                    display: 'inline-block',
                    background: '#cffc5b',
                    border: '4px solid #000',
                    borderRadius: 8,
                    padding: '0 16px',
                    boxShadow: '6px 6px 0 #f61ca6',
                    transform: 'rotate(-1deg)',
                    lineHeight: 1.3,
                    fontSize: '0.6em',
                    verticalAlign: 'middle',
                  }}>
                    Docs
                  </span>
                </h1>
                <p className="hero-desc">
                  A free, open, and blazing-fast REST API — serving random quotes, Indonesian jokes,
                  image overlays, image manipulation effects, and more.
                  Built with <strong>Elysia.js</strong>.
                </p>
                <div className="hero-tags">
                  <span className="badge badge-green">Free</span>
                  <span className="badge badge-purple">Open Source</span>
                  <span className="badge badge-teal">CORS Enabled</span>
                  <span className="badge badge-orange">GET Only</span>
                </div>
              </div>

              <div className="base-url-box">
                <span className="base-url-label">Base URL</span>
                <code className="base-url-value">https://apitwary.vercel.app</code>
                <button className="copy-btn" onClick={copyBaseUrl}>
                  {copiedBaseUrl ? '✓ Copied!' : '📋 Copy'}
                </button>
              </div>

              <h3>Endpoint overview</h3>
              <div className="overview-grid">
                <div className="overview-card">
                  <p className="overview-card-title" style={{ color: '#7c6fef' }}>Text & Quotes</p>
                  <div className="overview-routes">
                    <span className="overview-route">/api/bible</span>
                    <span className="overview-route">/api/gombal</span>
                    <span className="overview-route">/api/jokereceh</span>
                    <span className="overview-route">/api/jomokimg</span>
                  </div>
                </div>
                <div className="overview-card">
                  <p className="overview-card-title" style={{ color: '#5eead4' }}>Image Manipulation</p>
                  <div className="overview-routes">
                    <span className="overview-route">/api/imgmanip</span>
                  </div>
                </div>
                <div className="overview-card">
                  <p className="overview-card-title" style={{ color: '#f472b6' }}>Image Overlays</p>
                  <div className="overview-routes">
                    <span className="overview-route">/api/imagemanip/crush</span>
                    <span className="overview-route">/api/imagemanip/garbage</span>
                    <span className="overview-route">/api/imagemanip/hug</span>
                    <span className="overview-route">/api/imagemanip/kitabestie</span>
                    <span className="overview-route">/api/imagemanip/werebestie</span>
                    <span className="overview-route">/api/imagemanip/ship</span>
                  </div>
                </div>
                <div className="overview-card">
                  <p className="overview-card-title" style={{ color: '#f97316' }}>Common Query Param</p>
                  <p style={{ fontSize: '13px', marginBottom: '0.5rem' }}>All JSON endpoints accept:</p>
                  <div className="overview-routes">
                    <span className="overview-route">?count=N</span>
                  </div>
                  <p style={{ fontSize: '12px', marginTop: '6px' }}>Returns multiple results when N &gt; 1. Default: 1.</p>
                </div>
              </div>

              <h3>Global response format</h3>
              <p>All <strong>text/JSON endpoints</strong> return this shape:</p>
              <div className="code-block">
                <div className="code-header">
                  <span className="code-lang">JSON</span>
                  <button className="code-copy" id="copy-global" onClick={() => copyCode(`{\n  "status": 200,\n  "end_point": "/api/<endpoint>",\n  "method": "GET",\n  "data": { ... }\n}`, 'copy-global')}>copy</button>
                </div>
                <pre dangerouslySetInnerHTML={{ __html: `{
  <span class="tok-key">"status"</span>: <span class="tok-num">200</span>,
  <span class="tok-key">"end_point"</span>: <span class="tok-str">"/api/&lt;endpoint&gt;"</span>,
  <span class="tok-key">"method"</span>: <span class="tok-str">"GET"</span>,
  <span class="tok-key">"data"</span>: { <span class="tok-com">// object or array depending on count</span> }
}` }} />
              </div>
              <div className="tip tip-info">
                <span className="tip-icon">ℹ</span>
                <span><strong>Image endpoints</strong> (<code>/api/imgmanip</code> and all <code>/api/imagemanip/*</code>) return a raw <code>image/png</code> binary — no JSON wrapper.</span>
              </div>
            </section>

            <hr />

            {/* ENDPOINTS */}
            {ENDPOINTS.map((ep, index) => (
              <section key={ep.id} id={ep.id}>
                {index === 0 && (
                  <>
                    <p className="section-eyebrow" style={{ background: '#e0d5ff' }}>Text & Quotes</p>
                    <h2>Endpoints</h2>
                  </>
                )}
                {index === 4 && (
                  <>
                    {index > 0 && <hr />}
                    <p className="section-eyebrow" style={{ background: '#b3f0e8' }}>Image Manipulation</p>
                    <h2>Image Manipulation</h2>
                    <p>These endpoints accept an image URL and return a <strong>processed PNG image directly</strong> — no JSON wrapper, just raw binary image data.</p>
                  </>
                )}
                {index === 5 && (
                  <>
                    <hr />
                    <p className="section-eyebrow" style={{ background: '#ffd4e8' }}>Image Overlays</p>
                    <h2>Image Overlays</h2>
                    <p>These endpoints composite user-provided avatar images onto pre-designed meme templates. All return a raw <strong>image/png</strong>.</p>
                    <div className="tip tip-info">
                      <span className="tip-icon">ℹ</span>
                      <span>Always <code>encodeURIComponent()</code> your image URLs when passing them as query params.</span>
                    </div>
                  </>
                )}

                <motion.div 
                  className={`endpoint ${openEndpoints[ep.id] ? 'open' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <div className="endpoint-header" onClick={() => toggleEndpoint(ep.id)}>
                    <span className="method-pill">{ep.method}</span>
                    <div>
                      <div className="endpoint-path">{ep.path}</div>
                      <div className="endpoint-desc">{ep.desc}</div>
                    </div>
                    <span className="endpoint-toggle">▾</span>
                  </div>
                  <div className="endpoint-body">
                    <h3 style={{ marginTop: 0 }}>Query parameters</h3>
                    <table className="params-table">
                      <thead>
                        <tr>
                          <th>Param</th>
                          <th>Type</th>
                          <th>Required</th>
                          <th>Default</th>
                          <th>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ep.params.map((param, i) => (
                          <tr key={i}>
                            <td><span className="param-name">{param.name}</span></td>
                            <td><span className="param-type">{param.type}</span></td>
                            <td>
                              <span className={`param-required ${param.required ? 'req-yes' : 'req-no'}`}>
                                {param.required ? 'required' : 'optional'}
                              </span>
                            </td>
                            <td style={{ fontFamily: "'Space Mono', monospace", fontSize: '13px', fontWeight: 600 }}>{param.default}</td>
                            <td>{param.desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {ep.effects && (
                      <>
                        <h3>Available effects</h3>
                        <div className="effects-grid">
                          {ep.effects.map((effect, i) => (
                            <div key={i} className="effect-item">
                              <span className="effect-name">{effect}</span>
                              <span className="effect-desc">
                                {effect === 'grayscale' && 'Black & white'}
                                {effect === 'blur' && 'Soft blur r=5'}
                                {effect === 'flip' && 'Flip vertical'}
                                {effect === 'flop' && 'Mirror horizontal'}
                                {effect === 'negate' && 'Invert colors'}
                                {effect === 'sepia' && 'Warm sepia tone'}
                                {effect === 'rotate90' && 'Rotate 90° CW'}
                                {effect === 'rotate180' && 'Rotate 180°'}
                                {effect === 'pixelate' && 'Mosaic style'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {ep.responseSchema && (
                      <>
                        <h3>Response schema</h3>
                        <div className="schema-tree">
                          <pre>{ep.responseSchema}</pre>
                        </div>
                      </>
                    )}

                    <h3>Example request</h3>
                    <div className="code-block">
                      <div className="code-header">
                        <span className="code-lang">bash</span>
                        <button className="code-copy" id={`copy-req-${ep.id}`} onClick={() => copyCode(ep.exampleRequest, `copy-req-${ep.id}`)}>copy</button>
                      </div>
                      <pre><code>{ep.exampleRequest}</code></pre>
                    </div>

                    {ep.id === 'ship' && (
                      <div className="tip tip-warn">
                        <span className="tip-icon">⚠</span>
                        <span>Omit <code>&percentage=</code> entirely to hide the percentage overlay from the image.</span>
                      </div>
                    )}

                    {ep.exampleResponse && (
                      <>
                        <h3>{ep.id === 'imgmanip' ? 'Error responses' : 'Example response'}</h3>
                        <div className="code-block">
                          <div className="code-header">
                            <span className="code-lang">{ep.id === 'imgmanip' ? 'JSON · 400' : 'JSON'}</span>
                            <button className="code-copy" id={`copy-resp-${ep.id}`} onClick={() => copyCode(ep.exampleResponse, `copy-resp-${ep.id}`)}>copy</button>
                          </div>
                          <pre><code>{ep.exampleResponse}</code></pre>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              </section>
            ))}

            <hr />

            {/* ERRORS */}
            <section id="errors">
              <p className="section-eyebrow" style={{ background: '#ffe0e0', color: '#ef4444' }}>Reference</p>
              <h2>Error Handling</h2>
              <p>All endpoints use consistent HTTP status codes and error shapes.</p>

              <div className="error-grid">
                {[
                  { code: '200', className: 'e200', meaning: 'Success' },
                  { code: '400', className: 'e400', meaning: 'Bad Request — missing or invalid parameter' },
                  { code: '405', className: 'e405', meaning: 'Method Not Allowed — only GET is supported' },
                  { code: '500', className: 'e500', meaning: 'Internal Server Error — template missing, image fetch failed, etc.' }
                ].map((error, i) => (
                  <div key={i} className="error-row">
                    <div className={`error-code ${error.className}`}>{error.code}</div>
                    <div className="error-meaning">{error.meaning}</div>
                  </div>
                ))}
              </div>

              <h3>Error response shape</h3>
              <div className="code-block">
                <div className="code-header"><span className="code-lang">JSON</span></div>
                <pre>{`{
  "status": 400,
  "end_point": "/api/<endpoint>",
  "error": "Human-readable error message"
}`}</pre>
              </div>
              <p>Image endpoints also return JSON with this same shape even though the successful response is binary.</p>
            </section>

            <hr />

            {/* NOTES */}
            <section id="notes">
              <p className="section-eyebrow" style={{ background: '#fff9eb', color: '#eab308' }}>Reference</p>
              <h2>Notes & Tips</h2>

              <h3>URL encoding</h3>
              <p>Always <code>encodeURIComponent()</code> when passing image URLs as query parameters. The API handles both encoded and plain URLs, but encoding is the safer choice.</p>

              <h3>CORS</h3>
              <p>All endpoints return <code>Access-Control-Allow-Origin: *</code>, so they're safe to call from any frontend or bot environment.</p>

              <h3>Caching</h3>
              <p>Image overlay and manipulation responses include <code>Cache-Control: public, max-age=3600</code>. Generated images are cached for 1 hour per unique URL by any caching proxy or CDN in front of the API.</p>

              <h3>Rate limiting</h3>
              <p>No built-in rate limiting. If you expose the API publicly, consider adding one at the Elysia.js middleware level.</p>

              <h3>Template assets</h3>
              <p>The overlay endpoints depend on template images stored in <code>public/assets/</code>. Ensure these files are committed and deployed alongside the code.</p>

              <div className="tip tip-info">
                <span className="tip-icon">ℹ</span>
                <span>Built with <strong>Elysia.js</strong> · Images processed with <strong>Sharp</strong> & <strong>Canvas</strong></span>
              </div>
            </section>
          </main>
        </div>

        {/* Pixie mascot bottom right */}
        <div className="docs-pixie">
          <motion.div
            animate={{ 
              y: [0, -12, 0],
              rotate: [0, 3, -3, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 5,
              ease: "easeInOut"
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pixie/pix3.png" alt="pixie mascot" />
          </motion.div>
        </div>

        {/* Footer dari Next.js */}
        <Footer />
      </main>
    </>
  )
}