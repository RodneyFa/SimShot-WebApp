import { useState, useEffect } from 'react'
import { NAV_LINKS, FOOTER, BOOKING_URL } from '../data/content'
import MobileMenu              from './MobileMenu'

export default function Nav({ isMobile, onHoverOn, onHoverOff }) {
  const [scrolled,     setScrolled]     = useState(false)
  const [menuOpen,     setMenuOpen]     = useState(false)
  const [hoveredLink,  setHoveredLink]  = useState(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const navPadding = isMobile
    ? (scrolled ? '1rem 1.5rem 1rem 0.5rem' : '1.4rem 1.5rem 1.4rem 0.5rem')
    : (scrolled ? '1.2rem 4rem' : '2rem 4rem')

  const linkStyle = {
    color:          'var(--cream)',
    textDecoration: 'none',
    fontFamily:     'var(--sans)',
    fontWeight:     300,
    fontSize:       '0.78rem',
    letterSpacing:  '0.2em',
    textTransform:  'uppercase',
    cursor:         'pointer',
    background:     'none',
    border:         'none',
    padding:        0,
  }

  return (
    <>
      {menuOpen && (
        <MobileMenu
          onClose={() => setMenuOpen(false)}
          onHoverOn={onHoverOn}
          onHoverOff={onHoverOff}
        />
      )}

      <nav style={{
        position:       'fixed',
        top:            0,
        left:           0,
        right:          0,
        zIndex:         100,
        padding:        navPadding,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        background:     scrolled || menuOpen ? 'rgba(10,9,8,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom:   scrolled && !menuOpen ? '1px solid rgba(201,169,110,0.1)' : 'none',
        transition:     'all 0.4s',
      }}>
        {/* Logo */}
        <img
          src={FOOTER.logo}
          alt="SimShot Photography"
          style={{ height: isMobile ? 40 : 52 }}
        />

        {/* Desktop: inline links */}
        {!isMobile && (
          <ul style={{ display: 'flex', gap: '3rem', listStyle: 'none', margin: 0, padding: 0 }}>
            {NAV_LINKS.map((link) => (
              <li
                key={link.label}
                style={{ position: 'relative' }}
                onMouseEnter={() => { onHoverOn(); setHoveredLink(link.label) }}
                onMouseLeave={() => { onHoverOff(); setHoveredLink(null) }}
              >
                <a href={link.href} className="nav-link" style={linkStyle}>
                  {link.label}
                </a>

                {/* Dropdown */}
                {link.children && hoveredLink === link.label && (
                  <ul style={{
                    position:        'absolute',
                    top:             '100%',
                    left:            '50%',
                    transform:       'translateX(-50%)',
                    listStyle:       'none',
                    margin:          0,
                    paddingTop:      '0.75rem',
                    paddingBottom:   '0.5rem',
                    background:      'rgba(10,9,8,0.97)',
                    backdropFilter:  'blur(20px)',
                    minWidth:        '140px',
                    display:         'flex',
                    flexDirection:   'column',
                  }}>
                    {link.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          style={{
                            display:        'block',
                            padding:        '0.6rem 1.5rem',
                            fontFamily:     'var(--sans)',
                            fontWeight:     300,
                            fontSize:       '0.72rem',
                            letterSpacing:  '0.18em',
                            textTransform:  'uppercase',
                            color:          'var(--cream)',
                            textDecoration: 'none',
                            transition:     'color 0.2s',
                            whiteSpace:     'nowrap',
                          }}
                          onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                          onMouseLeave={e => e.currentTarget.style.color = 'var(--cream)'}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Desktop: Book Now CTA */}
        {!isMobile && (
          <a
            href={BOOKING_URL}
            className="btn-primary"
            onMouseEnter={onHoverOn}
            onMouseLeave={onHoverOff}
            style={{
              fontFamily:     'var(--sans)',
              fontWeight:     300,
              fontSize:       '0.75rem',
              letterSpacing:  '0.2em',
              textTransform:  'uppercase',
              color:          'var(--gold)',
              border:         '1px solid rgba(201,169,110,0.5)',
              padding:        '0.7rem 1.8rem',
              background:     'none',
              cursor:         'pointer',
              transition:     'all 0.3s',
              textDecoration: 'none',
              display:        'inline-block',
            }}
          >
            Book Now
          </a>
        )}

        {/* Mobile: hamburger */}
        {isMobile && (
          <button
            className={`hamburger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span /><span /><span />
          </button>
        )}
      </nav>
    </>
  )
}
