/**
 * Nav.js
 * ─────────────────────────────────────────────────────────────
 * Fixed top navigation bar.
 *
 * Behaviour:
 *  • Transparent on load; gains a frosted-glass background after
 *    the user scrolls 60px down.
 *  • Desktop: shows inline links + "Book Now" CTA button.
 *  • Mobile (<768px): shows a hamburger icon that opens a
 *    full-screen overlay menu (MobileMenu component).
 *
 * Props:
 *  • isMobile  (bool) — switches between desktop/mobile layouts
 *  • onHoverOn  (fn)  — signals parent to enlarge the cursor ring
 *  • onHoverOff (fn)  — signals parent to shrink the cursor ring
 * ─────────────────────────────────────────────────────────────
 */

import { useState, useEffect } from 'react'
import { NAV_LINKS, FOOTER }   from '../data/content'
import MobileMenu              from './MobileMenu'

export default function Nav({ isMobile, onHoverOn, onHoverOff }) {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  // Add frosted-glass background after scrolling 60px
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scrolling while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const navPadding = isMobile
    ? (scrolled ? '1rem 1.5rem' : '1.4rem 1.5rem')
    : (scrolled ? '1.2rem 4rem' : '2rem 4rem')

  return (
    <>
      {/* Full-screen mobile menu overlay */}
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
          <ul style={{ display: 'flex', gap: '3rem', listStyle: 'none' }}>
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="nav-link"
                  onMouseEnter={onHoverOn}
                  onMouseLeave={onHoverOff}
                  style={{
                    color:          'var(--cream)',
                    textDecoration: 'none',
                    fontFamily:     'var(--sans)',
                    fontWeight:     300,
                    fontSize:       '0.78rem',
                    letterSpacing:  '0.2em',
                    textTransform:  'uppercase',
                  }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        )}

       {/* Desktop: Book Now CTA */}
        {!isMobile && (
          <a
            href="#contact"
            className ="btn-primary"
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

        {/* Mobile: hamburger icon */}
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
