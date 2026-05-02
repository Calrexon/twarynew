import { motion } from 'framer-motion'

export default function Ticker() {
  const text = '🔥 FREE FOREVER  •  NO API KEY  •  OPEN SOURCE  •  BUILT WITH COFFEE  •  10+ ENDPOINTS  •  '
  
  return (
    <div style={{
      background: '#cffc5b',
      overflow: 'hidden',
      borderTop: '3px solid #000',
      borderBottom: '3px solid #000',
      padding: '10px 0',
      width: '100%',
    }}>
      <motion.div
        style={{ 
          display: 'flex', 
          whiteSpace: 'nowrap',
          willChange: 'transform',
        }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{ 
          repeat: Infinity, 
          duration: 20,
          ease: 'linear',
        }}
      >
        {[0, 1].map((_, i) => (
          <span 
            key={i}
            style={{ 
              fontSize: 'clamp(0.6rem, 2vw, 0.8rem)', 
              fontWeight: 900, 
              color: '#000', 
              letterSpacing: '0.08em', 
              paddingRight: '2rem', 
              fontFamily: "'Space Grotesk', sans-serif",
              flexShrink: 0,
            }}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
