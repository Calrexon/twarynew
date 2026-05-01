import Head from "next/head";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import NavBar from "../components/NavBar";
import Ticker from "../components/Ticker";
import Footer from "../components/Footer";

const endpoints = [
  { method: "GET", path: "/api/papkitsu", description: "Kitsune fox photo in JSON format.", tag: "image" },
  { method: "GET", path: "/api/quoteid", description: "Returns motivational or inspirational quotes.", tag: "text" },
  { method: "GET", path: "/api/gombal", description: "Cheesy pickup lines to make you blush.", tag: "text" },
  { method: "GET", path: "/api/jokereceh", description: "God-tier cheap jokes.", tag: "text" },
  { method: "GET", path: "/api/quotedaily", description: "Fresh daily quote.", tag: "text" },
  { method: "GET", path: "/api/bible", description: "Bible verse.", tag: "text" },
  { method: "GET", path: "/api/imgmanip", description: "Apply image effects (grayscale, blur, etc.). Params: url, effect.", tag: "image" },
  { method: "GET", path: "/api/imgoverlay/crush", description: "Crush meme overlay template.", tag: "image" },
  { method: "GET", path: "/api/imgoverlay/hitler", description: "Hitler meme overlay template.", tag: "image" },
  { method: "GET", path: "/api/imgoverlay/garbage", description: "Garbage meme overlay template.", tag: "image" },
  { method: "GET", path: "/api/imgoverlay/trash", description: "Trash meme overlay template.", tag: "image" },
];

const stagger = {
  container: { animate: { transition: { staggerChildren: 0.07 } } },
  item: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  },
};

export default function Docs() {
  const baseUrl = "https://twaryapi-dusky.vercel.app";
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copy = useCallback((text, index) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  }, []);

  return (
    <>
      <Head>
        <title>Documentation — TwaryAPI</title>
        <meta name="description" content="Documentation for all TwaryAPI endpoints" />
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
              📚 DOCUMENTATION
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
              API Docs
              <span style={{
                display: 'inline-block',
                background: '#FFD700', 
                border: '3px solid #000',
                borderRadius: 8, 
                padding: '0 12px',
                boxShadow: '4px 4px 0 #000',
                transform: 'rotate(-1deg)',
                marginLeft: '0.5rem',
              }}>& Funs</span>
            </h1>

            <p style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: 'clamp(0.9rem, 3vw, 1.1rem)',
              color: '#555',
              maxWidth: 500,
              margin: '0 auto 1.5rem',
              lineHeight: 1.6,
            }}>
              All endpoints are free. No API key needed. Just grab the URL and ship it.
            </p>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: '#fff',
              border: '3px solid #000',
              borderRadius: 12,
              padding: '0.75rem 1.25rem',
              boxShadow: '4px 4px 0 #000',
            }}>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '0.75rem',
                color: '#555',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>Base URL</span>
              <code style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.85rem',
                fontWeight: 700,
                color: '#000',
              }}>{baseUrl}</code>
              <button
                onClick={() => copy(baseUrl, 'base')}
                style={{
                  background: '#000',
                  color: '#FFD700',
                  border: '2px solid #000',
                  borderRadius: 6,
                  padding: '4px 12px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {copiedIndex === 'base' ? '✓ Copied!' : 'Copy'}
              </button>
            </div>
          </motion.div>
        </section>

        {/* Endpoint Count */}
        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 2rem' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ textAlign: 'center' }}
          >
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 900,
              fontSize: '0.8rem',
              color: '#000',
              background: '#FFD700',
              padding: '6px 16px',
              border: '2px solid #000',
              borderRadius: 20,
              boxShadow: '2px 2px 0 #000',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              🎯 {endpoints.length} Endpoints Ready to Use 🔥
            </span>
          </motion.div>
        </section>

        {/* Endpoints Grid */}
        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem' }}>
          <motion.div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1rem',
              marginBottom: '3rem',
            }}
            variants={stagger.container}
            initial="initial"
            animate="animate"
          >
            {endpoints.map((ep, i) => {
              const fullUrl = `${baseUrl}${ep.path}`;
              return (
                <motion.div
                  key={i}
                  variants={stagger.item}
                  whileHover={{ rotate: -1, scale: 1.02 }}
                  style={{
                    background: '#fff',
                    border: '3px solid #000',
                    borderRadius: 14,
                    padding: '1.25rem',
                    boxShadow: '5px 5px 0 #000',
                    transition: 'all 0.15s',
                    cursor: 'pointer',
                  }}
                  onClick={() => window.open(fullUrl, '_blank')}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                  }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        background: '#000',
                        color: '#FFD700',
                        padding: '2px 8px',
                        borderRadius: 4,
                      }}>{ep.method}</span>
                      <span style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        background: ep.tag === 'image' ? '#FF6B35' : '#39FF14',
                        color: '#000',
                        padding: '2px 8px',
                        borderRadius: 4,
                        border: '2px solid #000',
                      }}>
                        {ep.tag === 'image' ? '🖼️ Image' : '📝 Text'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          copy(fullUrl, i);
                        }}
                        style={{
                          background: '#FFD700',
                          border: '2px solid #000',
                          borderRadius: 6,
                          padding: '4px 8px',
                          cursor: 'pointer',
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          transition: 'all 0.15s',
                          boxShadow: '2px 2px 0 #000',
                        }}
                      >
                        {copiedIndex === i ? '✓ Copied!' : 'Copy URL'}
                      </button>
                    </div>
                  </div>

                  <code style={{
                    display: 'block',
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: '#000',
                    marginBottom: '0.5rem',
                  }}>{ep.path}</code>
                  
                  <p style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '0.8rem',
                    color: '#555',
                    lineHeight: 1.5,
                    marginBottom: '0.75rem',
                    fontWeight: 500,
                  }}>{ep.description}</p>

                  <div style={{
                    borderTop: '2px solid #000',
                    paddingTop: '0.75rem',
                  }}>
                    <code style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '0.7rem',
                      color: '#888',
                      wordBreak: 'break-all',
                    }}>{fullUrl}</code>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* Quick Usage Section */}
        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 3rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ marginBottom: '1.5rem' }}>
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
                QUICK START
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
                💻 How to Use
              </h2>
            </div>

            <div style={{
              background: '#0D0D0D',
              border: '3px solid #000',
              borderRadius: 12,
              boxShadow: '7px 7px 0 #000',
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
                  {['#FF5F56', '#FFBD2E', '#27C93F'].map((c, i) => (
                    <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
                  ))}
                </div>
                <span style={{ 
                  fontFamily: "'Space Mono', monospace", 
                  fontSize: '0.75rem', 
                  color: '#777' 
                }}>example.js</span>
                <button
                  onClick={() => copy(`const res = await fetch("${baseUrl}/api/gombal");\nconst data = await res.json();\n\nconsole.log(data);`, 'code')}
                  style={{
                    background: copiedIndex === 'code' ? '#39FF14' : '#FFD700',
                    color: '#000',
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
                  {copiedIndex === 'code' ? '✓ Copied!' : 'Copy'}
                </button>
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
                <span style={{ color: '#999' }}>{'// Fetch any endpoint, no API key needed!'}</span>{'\n'}
                <span style={{ color: '#79B8FF' }}>const</span>{' '}
                <span style={{ color: '#E4E4E4' }}>res</span>{' = '}
                <span style={{ color: '#F97583' }}>await</span>{' '}
                <span style={{ color: '#E4E4E4' }}>fetch</span>
                {'("'}<span style={{ color: '#9ECBFF' }}>{baseUrl}/api/gombal</span>{'");\n'}
                <span style={{ color: '#79B8FF' }}>const</span>{' data = '}
                <span style={{ color: '#F97583' }}>await</span>{' res.'}
                <span style={{ color: '#E4E4E4' }}>json</span>{'();\n\n'}
                <span style={{ color: '#79B8FF' }}>console</span>{'.'}
                <span style={{ color: '#E4E4E4' }}>log</span>{'(data);\n'}
                <span style={{ color: '#999' }}>{'// That\'s it. You\'re done. 🚀'}</span>
              </pre>
            </div>
          </motion.div>
        </section>

        <Footer />
      </main>
    </>
  );
}