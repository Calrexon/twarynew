import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/router'

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Docs', path: '/docs' },
    { label: 'Tester', path: '/tester' },
    { label: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => router.pathname === path

  return (
    <>
      <nav style={{
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        zIndex: 1000,
        background: scrolled ? '#fff' : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: scrolled ? 'none' : 'blur(10px)',
        borderBottom: scrolled ? '3px solid #000' : '3px solid transparent',
        transition: 'all 0.3s ease',
      }}>
        <div style={{ 
          maxWidth: 1100, 
          margin: '0 auto', 
          padding: '0 1.5rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          height: 64 
        }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <div style={{
              background: '#FFD700', 
              border: '3px solid #000', 
              borderRadius: 8,
              width: 36, 
              height: 36, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontWeight: 900, 
              fontSize: '1rem', 
              color: '#000', 
              boxShadow: '3px 3px 0 #000',
              fontFamily: "'Space Grotesk', sans-serif",
            }}>T</div>
            <span style={{ 
              fontFamily: "'Space Grotesk', sans-serif", 
              fontWeight: 900, 
              fontSize: '1.15rem', 
              color: '#000', 
              letterSpacing: '-0.02em' 
            }}>
              TwaryAPI
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="desktop-nav" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {navItems.map(item => (
              <a key={item.label} 
                href={item.path} 
                style={{
                  fontFamily: "'Space Grotesk', sans-serif", 
                  fontWeight: 700, 
                  fontSize: '0.9rem',
                  color: '#000', 
                  textDecoration: 'none', 
                  padding: '6px 16px',
                  border: isActive(item.path) ? '2px solid #000' : '2px solid transparent', 
                  borderRadius: 6,
                  background: isActive(item.path) ? '#FFD700' : 'transparent',
                  boxShadow: isActive(item.path) ? '2px 2px 0 #000' : 'none',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { 
                  e.currentTarget.style.border = '2px solid #000'
                  e.currentTarget.style.background = '#FFD700'
                  e.currentTarget.style.boxShadow = '2px 2px 0 #000'
                }}
                onMouseLeave={e => { 
                  if (!isActive(item.path)) {
                    e.currentTarget.style.border = '2px solid transparent'
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.boxShadow = 'none'
                  }
                }}
              >{item.label}</a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button 
            className="hamburger-btn" 
            onClick={() => setMenuOpen(v => !v)} 
            style={{
              background: '#FFD700', 
              border: '3px solid #000', 
              borderRadius: 6,
              width: 42, 
              height: 42, 
              cursor: 'pointer', 
              fontWeight: 900, 
              fontSize: '1rem',
              boxShadow: '3px 3px 0 #000', 
              display: 'none', 
              alignItems: 'center', 
              justifyContent: 'center',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              style={{ 
                position: 'fixed', 
                inset: 0, 
                background: 'rgba(0,0,0,0.5)', 
                zIndex: 950 
              }} 
            />
            <motion.div 
              initial={{ x: '100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                position: 'fixed', 
                top: 0, 
                right: 0, 
                width: '80%', 
                maxWidth: 320, 
                height: '100vh',
                background: '#fff', 
                borderLeft: '4px solid #000', 
                zIndex: 960,
                display: 'flex', 
                flexDirection: 'column', 
                padding: '1.5rem',
              }}
            >
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '2rem' 
              }}>
                <span style={{ 
                  fontFamily: "'Space Grotesk', sans-serif", 
                  fontWeight: 900, 
                  fontSize: '1.2rem' 
                }}>Menu</span>
                <button 
                  onClick={() => setMenuOpen(false)} 
                  style={{
                    background: '#FFD700', 
                    border: '2px solid #000', 
                    borderRadius: 6,
                    width: 36, 
                    height: 36, 
                    cursor: 'pointer', 
                    fontWeight: 900,
                  }}
                >✕</button>
              </div>
              {navItems.map(item => (
                <a 
                  key={item.label} 
                  href={item.path} 
                  onClick={() => setMenuOpen(false)} 
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif", 
                    fontWeight: 800, 
                    fontSize: '1.4rem',
                    color: '#000', 
                    textDecoration: 'none', 
                    padding: '1rem 0',
                    borderBottom: '2px solid #eee', 
                    display: 'flex', 
                    justifyContent: 'space-between',
                  }}
                >
                  {item.label} <span>→</span>
                </a>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
