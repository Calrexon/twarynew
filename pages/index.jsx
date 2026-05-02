import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import NavBar from '../components/NavBar'
import Ticker from '../components/Ticker'
import Footer from '../components/Footer'

const JOKES = [
  'Why do programmers prefer dark mode? Because light attracts bugs. 🐛',
  'This API is so fast, it replied before you asked. ⚡',
  'Free APIs are like free pizza — suspicious but you still eat it. 🍕',
  'Error 404: A reason to pay for this API not found. 💸',
  'Our uptime is 99.9%. The 0.1% is us eating lunch. 🍜',
]

const FEATURES = [
  { emoji: '⚡', title: 'Sub-100ms', desc: 'Faster than your attention span. Seriously.' },
  { emoji: '🔓', title: 'No API Key', desc: 'Just hit the endpoint. Zero setup, zero excuses.' },
  { emoji: '🛠', title: '10+ Endpoints', desc: 'Jokes, facts, generators — all free, all ridiculous.' },
]

const ENDPOINTS = [
  { method: 'GET', path: '/api/joke', label: 'Random Joke', color: '#39FF14' },
  { method: 'GET', path: '/api/fact', label: 'Fun Fact', color: '#FF6B35' },
  { method: 'POST', path: '/api/roast', label: 'Get Roasted', color: '#FF2079' },
  { method: 'GET', path: '/api/quote', label: 'Dev Quote', color: '#FFD700' },
]

function StatBadge({ value, label }) {
  return (
    <motion.div 
      whileHover={{ rotate: -2, scale: 1.04 }} 
      style={{
        background: '#cffc5b', 
        border: '3px solid #000', 
        borderRadius: 12,
        boxShadow: '5px 5px 0 #000', 
        padding: '1.25rem 1.5rem', 
        textAlign: 'center', 
        cursor: 'default',
      }}
    >
      <div style={{ 
        fontFamily: "'Space Grotesk', sans-serif", 
        fontWeight: 900, 
        fontSize: 'clamp(1.8rem,6vw,2.8rem)', 
        color: '#000', 
        lineHeight: 1 
      }}>{value}</div>
      <div style={{ 
        fontFamily: "'Space Grotesk', sans-serif", 
        fontWeight: 600, 
        fontSize: '0.8rem', 
        color: '#333', 
        marginTop: 4 
      }}>{label}</div>
    </motion.div>
  )
}

export default function Home() {
  const [joke, setJoke] = useState(0)
  const [copied, setCopied] = useState(false)
  const [activeEp, setActiveEp] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setJoke(j => (j + 1) % JOKES.length), 3200)
    return () => clearInterval(t)
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText('https://api.twary.xyz/v1/joke')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.log('Copy failed:', err)
    }
  }

  const heroVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  }
  const heroItem = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <>
      
      <NavBar />
      
      <main>
        {/* ──── TICKER - Now inside main, right after navbar ──── */}
        <Ticker />

        {/* ──── HERO ──── */}
        <section style={{ 
          maxWidth: 1100, 
          margin: '0 auto', 
          padding: 'clamp(3rem,10vw,7rem) 1.5rem 4rem', 
          position: 'relative' 
        }}>
          {/* Decorative blobs */}
          <div className="float-deco" style={{
            position: 'absolute', top: '8%', right: '4%', width: 100, height: 100,
            background: '#f61ca6', border: '3px solid #000', borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%',
            zIndex: 0,
          }} />
          <div className="float-deco" style={{
            position: 'absolute', bottom: '10%', left: '2%', width: 70, height: 70,
            background: '#cffc5b', border: '3px solid #000', borderRadius: '50%',
            zIndex: 0, animationDelay: '1.2s',
          }} />
          <div className="float-deco" style={{
            position: 'absolute', top: '35%', right: '10%', width: 55, height: 55,
            background: '#000', border: '3px solid #f61ca6', borderRadius: 8,
            zIndex: 0, animationDelay: '0.7s',
          }} />

          {/* Mascot Pixie 1 */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="hero-mascot"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pixie/pix1.png" alt="pixie mascot" style={{ width: '100%' }} />
          </motion.div>

          <motion.div 
            variants={heroVariants} 
            initial="hidden" 
            animate="show"
            style={{ position: 'relative', zIndex: 1 }}
          >
            <motion.div variants={heroItem} style={{ marginBottom: '1.5rem' }}>
              <motion.span
                animate={{ rotate: [0, -2, 2, -2, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                style={{
                  display: 'inline-block',
                  background: '#cffc5b', 
                  color: '#000',
                  fontWeight: 900, 
                  fontSize: '0.8rem', 
                  letterSpacing: '0.1em',
                  padding: '6px 18px', 
                  border: '2px solid #000', 
                  borderRadius: 6,
                  boxShadow: '3px 3px 0 #f61ca6',
                }}
              >
                🎉 100% FREE · NO SIGN UP · OPEN SOURCE
              </motion.span>
            </motion.div>

            <motion.h1 variants={heroItem} style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(2.5rem, 9vw, 6.5rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              color: '#000',
              maxWidth: 800,
              marginBottom: '1.5rem',
            }}>
              The API<br />
              <span style={{
                display: 'inline-block',
                background: '#f61ca6', 
                color: '#fff',
                border: '4px solid #000',
                borderRadius: 8, 
                padding: '0 16px',
                boxShadow: '6px 6px 0 #000',
                transform: 'rotate(-1deg)',
                lineHeight: 1.3,
              }}>That Slaps.</span>
            </motion.h1>

            <motion.p variants={heroItem} style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: 'clamp(1rem, 3vw, 1.25rem)',
              color: '#444',
              maxWidth: 520,
              lineHeight: 1.6,
              marginBottom: '2rem',
            }}>
              A free, public REST API for developers. No auth, no setup, no nonsense. Just grab the URL and ship it.
            </motion.p>

            {/* Joke carousel */}
            <motion.div variants={heroItem} style={{
              background: '#000', 
              border: '3px solid #000', 
              borderRadius: 10,
              padding: '0.9rem 1.25rem', 
              marginBottom: '2rem',
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: 12,
              boxShadow: '5px 5px 0 #cffc5b', 
              maxWidth: 560,
            }}>
              <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>😂</span>
              <AnimatePresence mode="wait">
                <motion.p 
                  key={joke}
                  initial={{ opacity: 0, y: 8 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  style={{ 
                    fontFamily: "'Space Mono', monospace", 
                    fontSize: 'clamp(0.7rem, 2.5vw, 0.85rem)', 
                    color: '#cffc5b', 
                    margin: 0, 
                    fontWeight: 400 
                  }}
                >
                  {JOKES[joke]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <motion.div variants={heroItem} style={{ 
              display: 'flex', 
              gap: '1rem', 
              flexWrap: 'wrap', 
              marginBottom: '3rem' 
            }}>
              <a href="/docs" className="cta-primary">📚 Read the Docs →</a>
              <a href="/tester" className="cta-secondary">⚡ Try it Live</a>
            </motion.div>

            {/* Code block */}
            <motion.div variants={heroItem} style={{ maxWidth: 600 }}>
              <div style={{
                background: '#0D0D0D', 
                border: '3px solid #000', 
                borderRadius: 12,
                boxShadow: '7px 7px 0 #f61ca6', 
                overflow: 'hidden',
              }}>
                <div style={{
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem', 
                  borderBottom: '2px solid #333', 
                  background: '#1a1a1a',
                }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['#f61ca6', '#cffc5b', '#27C93F'].map((c, i) => (
                      <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                  <span style={{ 
                    fontFamily: "'Space Mono', monospace", 
                    fontSize: '0.75rem', 
                    color: '#777' 
                  }}>example.js</span>
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    onClick={copy}
                    style={{
                      background: copied ? '#cffc5b' : '#f61ca6', 
                      color: copied ? '#000' : '#fff',
                      border: '2px solid #555', 
                      borderRadius: 5,
                      fontFamily: "'Space Grotesk', sans-serif", 
                      fontWeight: 700, 
                      fontSize: '0.7rem',
                      padding: '3px 10px', 
                      cursor: 'pointer', 
                      transition: 'all 0.2s',
                    }}
                  >
                    {copied ? '✓ Copied!' : 'Copy'}
                  </motion.button>
                </div>
                <pre style={{
                  padding: '1.25rem 1.5rem',
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 'clamp(0.68rem, 2.5vw, 0.82rem)',
                  lineHeight: 1.75,
                  color: '#E4E4E4',
                  overflowX: 'auto',
                  margin: 0,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}>
                  <span style={{ color: '#999' }}>{'// No API key needed. Seriously.'}</span>{'\n'}
                  <span style={{ color: '#f61ca6' }}>const</span>{' '}
                  <span style={{ color: '#E4E4E4' }}>res</span>{' = '}
                  <span style={{ color: '#cffc5b' }}>await</span>{' '}
                  <span style={{ color: '#E4E4E4' }}>fetch</span>
                  {'("'}<span style={{ color: '#cffc5b' }}>https://api.twary.xyz/v1/joke</span>{'");\n'}
                  <span style={{ color: '#f61ca6' }}>const</span>{' data = '}
                  <span style={{ color: '#cffc5b' }}>await</span>{' res.'}
                  <span style={{ color: '#E4E4E4' }}>json</span>{'();\n\n'}
                  <span style={{ color: '#f61ca6' }}>console</span>{'.'}
                  <span style={{ color: '#E4E4E4' }}>log</span>{'(data.joke);\n'}
                  <span style={{ color: '#999' }}>{'// "Why do Java devs wear glasses? Because they don\'t C#" 🥁'}</span>
                </pre>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ──── STATS ──── */}
        <section style={{ 
          background: '#000', 
          borderTop: '3px solid #000', 
          borderBottom: '3px solid #000', 
          padding: '3rem 1.5rem' 
        }}>
          <div style={{
            maxWidth: 1100, 
            margin: '0 auto',
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
            gap: '1rem',
          }}>
            {[
              { value: '10+', label: 'Endpoints' },
              { value: '99.9%', label: 'Uptime' },
              { value: '<100ms', label: 'Response Time' },
              { value: '∞', label: 'Rate Limit' },
            ].map((s, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }} 
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <StatBadge {...s} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* ──── FEATURES ──── */}
        <section style={{ 
          maxWidth: 1100, 
          margin: '0 auto', 
          padding: 'clamp(3rem,8vw,6rem) 1.5rem' 
        }}>
          <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <span className="section-tag">WHY TWARYAPI?</span>
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif", 
              fontWeight: 900,
              fontSize: 'clamp(2rem,6vw,3.5rem)', 
              letterSpacing: '-0.04em', 
              color: '#000',
            }}>
              Built different.
            </h2>
          </div>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
            gap: '1.25rem' 
          }}>
            {FEATURES.map((f, i) => (
              <motion.div key={i}
                className="card-brutalist"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ rotate: i % 2 === 0 ? -1 : 1 }}
              >
                <div style={{
                  width: 56, 
                  height: 56, 
                  background: '#cffc5b',
                  border: '3px solid #000', 
                  borderRadius: 10, 
                  display: 'flex',
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '1.8rem',
                  marginBottom: '1rem', 
                  boxShadow: '3px 3px 0 #000',
                }}>{f.emoji}</div>
                <h3 style={{ 
                  fontFamily: "'Space Grotesk', sans-serif", 
                  fontWeight: 900, 
                  fontSize: '1.3rem', 
                  color: '#000', 
                  marginBottom: 8 
                }}>{f.title}</h3>
                <p style={{ 
                  fontFamily: "'Space Grotesk', sans-serif", 
                  fontWeight: 500, 
                  fontSize: '0.95rem', 
                  color: '#555', 
                  lineHeight: 1.6 
                }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ──── ENDPOINTS EXPLORER ──── */}
        <section style={{ 
          background: '#0D0D0D', 
          borderTop: '3px solid #000', 
          borderBottom: '3px solid #000', 
          padding: 'clamp(3rem,8vw,5rem) 1.5rem' 
        }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
            <div style={{ marginBottom: '2.5rem' }}>
              <span style={{ 
                display: 'inline-block', 
                background: '#cffc5b', 
                color: '#000', 
                fontWeight: 900, 
                fontSize: '0.75rem', 
                letterSpacing: '0.12em', 
                padding: '4px 14px', 
                borderRadius: 4, 
                marginBottom: '0.75rem' 
              }}>ENDPOINTS</span>
              <h2 style={{ 
                fontFamily: "'Space Grotesk', sans-serif", 
                fontWeight: 900, 
                fontSize: 'clamp(2rem,5vw,3rem)', 
                letterSpacing: '-0.04em', 
                color: '#fff' 
              }}>
                Pick your weapon.
              </h2>
            </div>

            {/* Mascot Pixie 2 */}
            <motion.div 
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="endpoint-mascot"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pixie/pix2.png" alt="pixie mascot" style={{ width: '100%' }} />
            </motion.div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'clamp(200px,35%,280px) 1fr', 
              gap: '1.5rem', 
              alignItems: 'start' 
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {ENDPOINTS.map((ep, i) => (
                  <div 
                    key={i} 
                    className={`ep-card ${activeEp === i ? 'active' : ''}`}
                    onClick={() => setActiveEp(i)}
                    style={{ background: activeEp === i ? '#cffc5b' : '#fff' }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        setActiveEp(i)
                      }
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="method-badge" style={{ 
                        background: ep.color, 
                        borderColor: '#000' 
                      }}>{ep.method}</span>
                      <span style={{ 
                        fontFamily: "'Space Mono', monospace", 
                        fontSize: '0.8rem', 
                        color: '#000', 
                        fontWeight: 700 
                      }}>{ep.path}</span>
                    </div>
                    <div style={{ 
                      fontFamily: "'Space Grotesk', sans-serif", 
                      fontSize: '0.8rem', 
                      color: '#555', 
                      marginTop: 4, 
                      fontWeight: 600 
                    }}>{ep.label}</div>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={activeEp}
                  initial={{ opacity: 0, x: 16 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    background: '#1a1a1a', 
                    border: '3px solid #555', 
                    borderRadius: 12,
                    padding: '1.5rem', 
                    boxShadow: '6px 6px 0 #cffc5b',
                  }}
                >
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    marginBottom: '1rem' 
                  }}>
                    <span style={{
                      fontFamily: "'Space Mono', monospace", 
                      fontWeight: 700, 
                      fontSize: '0.9rem',
                      color: '#f61ca6',
                    }}>
                      {ENDPOINTS[activeEp].method} {ENDPOINTS[activeEp].path}
                    </span>
                    <span style={{
                      background: '#cffc5b', 
                      color: '#000', 
                      fontWeight: 900, 
                      fontSize: '0.7rem',
                      padding: '3px 10px', 
                      borderRadius: 4, 
                      border: '2px solid #000',
                    }}>200 OK</span>
                  </div>
                  <pre style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 'clamp(0.65rem,2vw,0.82rem)',
                    color: '#E4E4E4', 
                    lineHeight: 1.8, 
                    margin: 0,
                    overflowX: 'auto', 
                    whiteSpace: 'pre-wrap', 
                    wordBreak: 'break-word',
                  }}>
                    {activeEp === 0 && `{\n  "joke": "Why do Java devs wear glasses?\\n           Because they don't C#.",\n  "category": "dev",\n  "rating": "certified_banger"\n}`}
                    {activeEp === 1 && `{\n  "fact": "The first computer bug was an actual\\n         moth found in a relay.",\n  "source": "history",\n  "year": 1947\n}`}
                    {activeEp === 2 && `{\n  "roast": "Your code is like a mystery novel —\\n           nobody can follow it.",\n  "intensity": "medium",\n  "severity": "ouch"\n}`}
                    {activeEp === 3 && `{\n  "quote": "Make it work, make it right,\\n           make it fast.",\n  "author": "Kent Beck",\n  "tags": ["engineering", "craft"]\n}`}
                  </pre>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ──── TESTIMONIAL ──── */}
        <section style={{ 
          maxWidth: 1100, 
          margin: '0 auto', 
          padding: 'clamp(3rem,8vw,5rem) 1.5rem' 
        }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '1.25rem' 
          }}>
            {[
              { text: '"Used this for a hackathon. Won first place. Coincidence? I think not."', name: 'Alex K.', role: 'Hackathon Champion 🏆', color: '#cffc5b' },
              { text: '"Finally an API that doesn\'t require me to give my email, phone, and blood type."', name: 'Sam R.', role: 'Privacy Enjoyer 🕵️', color: '#f61ca6' },
              { text: '"I integrated this in 4 minutes. My boss thought I was a genius. He still doesn\'t know."', name: 'Jordan M.', role: 'Certified Giga Dev 💪', color: '#000' },
            ].map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }} 
                transition={{ delay: i * 0.1 }}
                whileHover={{ rotate: i % 2 === 0 ? -1.5 : 1.5, scale: 1.02 }}
                style={{
                  background: '#fff', 
                  border: '3px solid #000', 
                  borderRadius: 14,
                  boxShadow: `6px 6px 0 ${t.color}`, 
                  padding: '1.5rem',
                }}
              >
                <p style={{ 
                  fontFamily: "'Space Grotesk', sans-serif", 
                  fontWeight: 500, 
                  fontSize: 'clamp(0.9rem,2.5vw,1rem)', 
                  color: '#000', 
                  lineHeight: 1.6, 
                  marginBottom: '1.25rem' 
                }}>{t.text}</p>
                <div>
                  <div style={{ 
                    fontFamily: "'Space Grotesk', sans-serif", 
                    fontWeight: 900, 
                    fontSize: '0.9rem', 
                    color: '#000' 
                  }}>{t.name}</div>
                  <div style={{ 
                    fontFamily: "'Space Grotesk', sans-serif", 
                    fontWeight: 500, 
                    fontSize: '0.8rem', 
                    color: '#777' 
                  }}>{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ──── CTA BANNER ──── */}
        <section style={{ padding: '0 1.5rem 4rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, margin: "-50px" }}
            style={{
              maxWidth: 1100, 
              margin: '0 auto',
              background: '#cffc5b', 
              border: '4px solid #000', 
              borderRadius: 16,
              boxShadow: '8px 8px 0 #000', 
              padding: 'clamp(2rem,6vw,4rem)',
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center', 
              gap: '1.5rem',
              position: 'relative', 
              overflow: 'hidden',
            }}
          >
            <div className="float-deco" style={{
              position: 'absolute', 
              top: -30, 
              right: -20, 
              width: 100, 
              height: 100,
              background: '#f61ca6', 
              border: '3px solid #000', 
              borderRadius: '50%', 
              opacity: 0.4,
            }} />
            <div className="float-deco" style={{
              position: 'absolute', 
              bottom: -20, 
              left: 20, 
              width: 70, 
              height: 70,
              background: '#000', 
              border: '3px solid #cffc5b', 
              borderRadius: 8, 
              opacity: 0.4, 
              animationDelay: '1s',
            }} />
            <h2 style={{ 
              fontFamily: "'Space Grotesk', sans-serif", 
              fontWeight: 900, 
              fontSize: 'clamp(1.8rem,6vw,3.5rem)', 
              letterSpacing: '-0.04em', 
              color: '#000', 
              position: 'relative', 
              zIndex: 1 
            }}>
              Stop reading.<br />Start building.
            </h2>
            <div style={{ 
              display: 'flex', 
              gap: '1rem', 
              flexWrap: 'wrap', 
              justifyContent: 'center', 
              position: 'relative', 
              zIndex: 1 
            }}>
              <a href="/docs" style={{
                background: '#000', 
                color: '#cffc5b',
                fontFamily: "'Space Grotesk', sans-serif", 
                fontWeight: 900, 
                fontSize: '1rem',
                padding: '14px 32px', 
                border: '3px solid #000', 
                borderRadius: 8,
                boxShadow: '5px 5px 0 #f61ca6', 
                cursor: 'pointer', 
                textDecoration: 'none',
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: 8, 
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { 
                e.currentTarget.style.transform = 'translate(-3px,-3px)'
                e.currentTarget.style.boxShadow = '8px 8px 0 #f61ca6'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.transform = ''
                e.currentTarget.style.boxShadow = '5px 5px 0 #f61ca6'
                e.currentTarget.style.color = '#cffc5b'
              }}
              >Read the Docs →</a>
            </div>
          </motion.div>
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
              src="/pixie/pix3.png" 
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