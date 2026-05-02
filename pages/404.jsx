import Head from 'next/head'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import NavBar from '../components/NavBar'
import Ticker from '../components/Ticker'
import Footer from '../components/Footer'

export default function Custom404() {
  const [countdown, setCountdown] = useState(5)
  const router = useRouter()

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          router.push('/')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [router])

  return (
    <>
      <Head>
        <title>404 — Page Not Found</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      
      <NavBar />
      
      <main>
        <Ticker />

        <section style={{ 
          maxWidth: 1100, 
          margin: '0 auto', 
          padding: 'clamp(4rem, 15vw, 8rem) 1.5rem',
          textAlign: 'center',
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(5rem, 20vw, 12rem)',
              lineHeight: 0.8,
              letterSpacing: '-0.05em',
              color: '#000',
              marginBottom: '2rem',
              position: 'relative'
            }}>
              404
              <motion.span
                animate={{ rotate: [0, 10, -10, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                style={{
                  position: 'absolute',
                  top: '10%',
                  right: '-10%',
                  fontSize: 'clamp(2rem, 8vw, 4rem)',
                  background: '#cffc5b',
                  border: '3px solid #000',
                  borderRadius: '50%',
                  width: '1.5em',
                  height: '1.5em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '4px 4px 0 #000',
                }}
              >
                ❓
              </motion.span>
            </h1>

            {/* Mascot Pixie 2 */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="err-mascot"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pixie/pix2.png" alt="pixie mascot" style={{ width: '100%' }} />
            </motion.div>

            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(1.5rem, 5vw, 3rem)',
              color: '#000',
              marginBottom: '1rem',
              textTransform: 'uppercase'
            }}>
              Whoops! You're Lost.
            </h2>

            <p style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 'clamp(1rem, 3vw, 1.25rem)',
              color: '#555',
              marginBottom: '2.5rem',
              maxWidth: '600px'
            }}>
              This page doesn't exist. Don't worry, we're teleporting you back home in{' '}
              <span style={{ 
                color: '#f61ca6', 
                fontFamily: "'Space Mono', monospace",
                background: '#000',
                padding: '2px 10px',
                borderRadius: '6px',
                marginLeft: '4px'
              }}>
                {countdown}s
              </span>
            </p>

            <a href="/" className="cta-primary">
              Take Me Home Now →
            </a>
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
              src="/pixie/pix4.png" 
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
