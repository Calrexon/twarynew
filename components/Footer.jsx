export default function Footer() {
  const links = ['Home', 'Docs', 'Tester', 'Contact']
  
  return (
    <footer style={{ 
      background: '#000', 
      borderTop: '3px solid #000', 
      padding: '2rem 1.5rem', 
      textAlign: 'center' 
    }}>
      <div style={{ 
        maxWidth: 1100, 
        margin: '0 auto', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        gap: '1rem' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img 
            src="/pixie/pixlogo.png" 
            alt="TwaryAPI Logo" 
            style={{
              width: 36, 
              height: 36, 
              objectFit: 'contain'
            }} 
          />
          <span style={{ 
            fontFamily: "'Space Grotesk', sans-serif", 
            fontWeight: 900, 
            fontSize: '1.1rem', 
            color: '#fff' 
          }}>TwaryAPI</span>
        </div>
        <div style={{ 
          display: 'flex', 
          gap: '1.5rem', 
          flexWrap: 'wrap', 
          justifyContent: 'center' 
        }}>
          {links.map(l => (
            <a key={l} 
              href={l === 'Home' ? '/' : `/${l.toLowerCase()}`} 
              style={{
                fontFamily: "'Space Grotesk', sans-serif", 
                fontWeight: 700, 
                fontSize: '0.85rem', 
                color: '#999',
                transition: 'color 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#f61ca6'}
              onMouseLeave={e => e.currentTarget.style.color = '#999'}
            >{l}</a>
          ))}
        </div>
        <p style={{ 
          fontFamily: "'Space Grotesk', sans-serif", 
          fontWeight: 500, 
          fontSize: '0.8rem', 
          color: '#555' 
        }}>
          © {new Date().getFullYear()} TwaryAPI · Made with ☕ and questionable decisions
        </p>
      </div>
    </footer>
  )
}
