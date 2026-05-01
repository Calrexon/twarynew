import Head from 'next/head'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useCallback } from 'react'
import NavBar from '../components/NavBar'
import Ticker from '../components/Ticker'
import Footer from '../components/Footer'

// ─── GANTI dengan email kamu ───────────────────────────
const FORMSUBMIT_EMAIL = 'reincalnatan@gmail.com'
// ───────────────────────────────────────────────────────

const CATEGORIES = [
  { value: 'general',    label: 'General',    emoji: '💬',  color: '#FFD700' },
  { value: 'bug',        label: 'Bug Report', emoji: '🐛',  color: '#FF2079' },
  { value: 'suggestion', label: 'Suggestion', emoji: '💡',  color: '#FF6B35' },
  { value: 'support',    label: 'Support',    emoji: '🎧',  color: '#39FF14' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', category: 'general', subject: '', message: '' })
  const [status, setStatus] = useState(null)
  const [charCount, setCharCount] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (name === 'message') setCharCount(value.length)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: `[${form.category.toUpperCase()}] ${form.subject}`,
          message: form.message,
          _captcha: 'false',
          _template: 'table',
        }),
      })
      const data = await res.json()
      if (data.success === 'true' || data.success === true) {
        setStatus('success')
        setForm({ name: '', email: '', category: 'general', subject: '', message: '' })
        setCharCount(0)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(FORMSUBMIT_EMAIL).then(() => {
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    })
  }, [])

  const contacts = [
    { emoji: '📧', label: 'Email', value: FORMSUBMIT_EMAIL, href: `mailto:${FORMSUBMIT_EMAIL}`, color: '#FFD700', copyable: true },
    { emoji: '💬', label: 'Discord', value: 'discord.gg/twary', href: 'https://discord.gg/twary', color: '#39FF14' },
    { emoji: '🐙', label: 'GitHub', value: 'github.com/twaryapi', href: 'https://github.com/twaryapix', color: '#000' },
  ]

  const stagger = {
    container: { animate: { transition: { staggerChildren: 0.1 } } },
    item: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    },
  }

  return (
    <>
      <Head>
        <title>Contact — TwaryAPI</title>
        <meta name="description" content="Get in touch with TwaryAPI. We'd love to hear from you!" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;900&family=Space+Mono:wght@400;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { 
          background: #FFFEF5; 
          font-family: 'Space Grotesk', sans-serif; 
          overflow-x: hidden;
          padding-top: 64px;
        }

        a { text-decoration: none; color: inherit; }
        button { background: none; border: none; cursor: pointer; font-family: inherit; }

        .desktop-nav { display: flex !important; }
        .hamburger-btn { display: none !important; }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }

        ::selection { background: #FFD700; color: #000; }

        @keyframes floatBounce {
          0%, 100% { transform: translateY(0px) rotate(-3deg); }
          50% { transform: translateY(-14px) rotate(3deg); }
        }
        .float-deco { 
          animation: floatBounce 3.5s ease-in-out infinite; 
          pointer-events: none;
        }
      `}</style>

      <NavBar />
      
      <main>
        <Ticker />

        {/* Header */}
        <section style={{ 
          maxWidth: 1100, 
          margin: '0 auto', 
          padding: 'clamp(3rem,10vw,5rem) 1.5rem 2.5rem',
          textAlign: 'center',
          position: 'relative',
        }}>
          <div className="float-deco" style={{
            position: 'absolute', top: '5%', right: '5%', width: 80, height: 80,
            background: '#FF6B35', border: '3px solid #000', borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%',
            zIndex: 0,
          }} />
          <div className="float-deco" style={{
            position: 'absolute', bottom: '10%', left: '3%', width: 60, height: 60,
            background: '#39FF14', border: '3px solid #000', borderRadius: '50%',
            zIndex: 0, animationDelay: '1.2s',
          }} />
          <div className="float-deco" style={{
            position: 'absolute', top: '40%', right: '10%', width: 45, height: 45,
            background: '#FF2079', border: '3px solid #000', borderRadius: 8,
            zIndex: 0, animationDelay: '0.7s',
          }} />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ position: 'relative', zIndex: 1 }}
          >
            <motion.span
              animate={{ rotate: [0, -2, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              style={{
                display: 'inline-block',
                background: '#000', 
                color: '#FFD700',
                fontWeight: 900, 
                fontSize: '0.75rem', 
                letterSpacing: '0.12em',
                padding: '4px 14px', 
                border: '2px solid #000', 
                borderRadius: 4,
                marginBottom: '1rem',
              }}
            >
              💬 CONTACT US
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
              Get in
              <span style={{
                display: 'inline-block',
                background: '#FFD700', 
                border: '3px solid #000',
                borderRadius: 8, 
                padding: '0 12px',
                boxShadow: '4px 4px 0 #000',
                transform: 'rotate(-1deg)',
                marginLeft: '0.5rem',
              }}>Touch</span>
            </h1>

            <p style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: 'clamp(0.9rem, 3vw, 1.1rem)',
              color: '#555',
              maxWidth: 500,
              margin: '0 auto',
              lineHeight: 1.6,
            }}>
              Questions, suggestions, or found a bug? Drop us a message and we'll get back to you ASAP.
            </p>
          </motion.div>
        </section>

        {/* Contact Cards */}
        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 3rem' }}>
          <motion.div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1rem',
            }}
            variants={stagger.container}
            initial="initial"
            animate="animate"
          >
            {contacts.map((c, i) => (
              <motion.div
                key={i}
                variants={stagger.item}
                whileHover={{ rotate: -1, scale: 1.02 }}
                style={{
                  background: '#fff',
                  border: '3px solid #000',
                  borderRadius: 14,
                  padding: '1.5rem',
                  boxShadow: '5px 5px 0 #000',
                  transition: 'all 0.15s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div style={{
                  width: 50,
                  height: 50,
                  background: c.color,
                  border: '3px solid #000',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  boxShadow: '3px 3px 0 #000',
                  flexShrink: 0,
                }}>
                  {c.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#888',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: 4,
                  }}>{c.label}</div>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: '#000',
                    wordBreak: 'break-all',
                  }}>{c.value}</div>
                </div>
                <div style={{ display: 'flex', gap: '0.25rem', flexShrink: 0 }}>
                  {c.copyable && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        copyEmail()
                      }}
                      style={{
                        background: '#FFD700',
                        border: '2px solid #000',
                        borderRadius: 6,
                        padding: '6px 10px',
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 700,
                        fontSize: '0.7rem',
                        cursor: 'pointer',
                        boxShadow: '2px 2px 0 #000',
                        transition: 'all 0.15s',
                      }}
                    >
                      {copiedEmail ? '✓ Copied!' : 'Copy'}
                    </button>
                  )}
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: '#000',
                      color: '#FFD700',
                      border: '2px solid #000',
                      borderRadius: 6,
                      padding: '6px 10px',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: '0.7rem',
                      textDecoration: 'none',
                      boxShadow: '2px 2px 0 #FFD700',
                      transition: 'all 0.15s',
                      display: 'inline-flex',
                      alignItems: 'center',
                    }}
                  >
                    Open →
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Contact Form */}
        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 3rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{
              background: '#fff',
              border: '3px solid #000',
              borderRadius: 20,
              padding: 'clamp(1.5rem, 5vw, 2.5rem)',
              boxShadow: '8px 8px 0 #000',
            }}
          >
            <div style={{ marginBottom: '2rem' }}>
              <span style={{
                display: 'inline-block',
                background: '#000',
                color: '#FFD700',
                fontWeight: 900,
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                padding: '4px 14px',
                borderRadius: 4,
                marginBottom: '0.75rem',
              }}>
                SEND A MESSAGE
              </span>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 900,
                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                letterSpacing: '-0.04em',
                color: '#000',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                💬 Drop us a line!
              </h2>
              <p style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 500,
                fontSize: '0.9rem',
                color: '#555',
                marginTop: '0.5rem',
              }}>
                We typically respond within 24 hours. No spam, promise! 🙏
              </p>
            </div>

            {/* Category Pills */}
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: '0.5rem', 
              marginBottom: '2rem' 
            }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setForm(prev => ({ ...prev, category: cat.value }))}
                  style={{
                    background: form.category === cat.value ? cat.color : '#fff',
                    color: form.category === cat.value ? '#000' : '#000',
                    border: '3px solid #000',
                    borderRadius: 8,
                    padding: '0.6rem 1rem',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    boxShadow: form.category === cat.value ? '3px 3px 0 #000' : '2px 2px 0 #000',
                    transform: form.category === cat.value ? 'translate(-2px,-2px)' : 'none',
                    transition: 'all 0.15s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <span style={{ fontSize: '1rem' }}>{cat.emoji}</span>
                  {cat.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                gap: '1.25rem',
                marginBottom: '1.25rem',
              }}>
                <div>
                  <label style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    color: '#000',
                    display: 'block',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>Your Name</label>
                  <input 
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
                      boxShadow: '2px 2px 0 #000',
                      transition: 'all 0.15s',
                    }}
                    type="text" 
                    name="name" 
                    placeholder="John Doe" 
                    value={form.name} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                <div>
                  <label style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    color: '#000',
                    display: 'block',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>Your Email</label>
                  <input 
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
                      boxShadow: '2px 2px 0 #000',
                      transition: 'all 0.15s',
                    }}
                    type="email" 
                    name="email" 
                    placeholder="john@example.com" 
                    value={form.email} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  color: '#000',
                  display: 'block',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>Subject</label>
                <input 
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
                    boxShadow: '2px 2px 0 #000',
                    transition: 'all 0.15s',
                  }}
                  type="text" 
                  name="subject" 
                  placeholder="How can we help?" 
                  value={form.subject} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '0.5rem',
                }}>
                  <label style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    color: '#000',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>Message</label>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: charCount > 900 ? '#FF2079' : '#888',
                  }}>
                    {charCount} / 1000
                  </span>
                </div>
                <textarea 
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
                    boxShadow: '2px 2px 0 #000',
                    transition: 'all 0.15s',
                    resize: 'vertical',
                    minHeight: 150,
                  }}
                  name="message" 
                  placeholder="Tell us everything..." 
                  value={form.message} 
                  onChange={handleChange} 
                  maxLength={1000} 
                  required 
                  rows={5} 
                />
              </div>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    background: '#39FF14',
                    border: '3px solid #000',
                    borderRadius: 12,
                    padding: '1rem 1.5rem',
                    boxShadow: '4px 4px 0 #000',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>✨</span>
                  <div>
                    <p style={{ 
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 900,
                      fontSize: '0.95rem',
                      color: '#000',
                      marginBottom: 2,
                    }}>
                      Message sent successfully!
                    </p>
                    <p style={{ 
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 500,
                      fontSize: '0.85rem',
                      color: '#333',
                    }}>
                      We'll get back to you ASAP. Thanks! 🚀
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    style={{
                      background: status === 'loading' ? '#ccc' : '#FFD700',
                      color: '#000',
                      border: '3px solid #000',
                      borderRadius: 8,
                      padding: '0.85rem 2rem',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 900,
                      fontSize: '0.95rem',
                      cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                      boxShadow: '4px 4px 0 #000',
                      transition: 'all 0.15s',
                      opacity: status === 'loading' ? 0.7 : 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                    onMouseEnter={e => {
                      if (status !== 'loading') {
                        e.currentTarget.style.transform = 'translate(-2px, -2px)'
                        e.currentTarget.style.boxShadow = '6px 6px 0 #000'
                      }
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = ''
                      e.currentTarget.style.boxShadow = '4px 4px 0 #000'
                    }}
                  >
                    {status === 'loading' ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          style={{
                            width: 18,
                            height: 18,
                            border: '2px solid #000',
                            borderTopColor: 'transparent',
                            borderRadius: '50%',
                          }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>📨 Send Message 🚀</>
                    )}
                  </button>
                  <span style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 500,
                    fontSize: '0.8rem',
                    color: '#888',
                  }}>
                    Powered by FormSubmit · No spam ever 🙏
                  </span>
                </div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    marginTop: '1rem',
                    background: '#fff',
                    border: '3px solid #FF2079',
                    borderRadius: 12,
                    padding: '1rem 1.5rem',
                    boxShadow: '4px 4px 0 #FF2079',
                    color: '#FF2079',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.9rem',
                  }}
                >
                  ⚠️ Failed to send message. Try again or email us directly!
                </motion.div>
              )}
            </form>
          </motion.div>
        </section>

        <Footer />
      </main>
    </>
  )
}