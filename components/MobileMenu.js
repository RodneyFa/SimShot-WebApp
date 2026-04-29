/**
 * MobileMenu.js
 * ─────────────────────────────────────────────────────────────
 * Full-screen overlay navigation for mobile viewports.
 * Rendered by Nav.js when the hamburger is tapped.
 *
 * Props:
 *  • onClose    (fn) — closes the menu (passed to each link's onClick)
 *  • onHoverOn  (fn) — cursor ring hover state
 *  • onHoverOff (fn) — cursor ring hover state
 * ─────────────────────────────────────────────────────────────
 */

import { NAV_LINKS } from '../data/content'

export default function MobileMenu({ onClose, onHoverOn, onHoverOff }) {
  return (
    <div className="mobile-menu">
      {/* Section links */}
      {NAV_LINKS.map((link) => (
        <a
          key={link}
          href={`#${link.toLowerCase()}`}
          className="mobile-menu-link"
          onClick={onClose}
        >
          {link}
        </a>
      ))}

      {/* Book Now CTA — styled differently from the section links */}
      <a
        href="#contact"
        onClick={onClose}
        onMouseEnter={onHoverOn}
        onMouseLeave={onHoverOff}
        style={{
          fontFamily:    'var(--sans)',
          fontWeight:    300,
          fontSize:      '1rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color:         'var(--gold)',
          textDecoration:'none',
          marginTop:     '1rem',
          border:        '1px solid rgba(201,169,110,0.4)',
          padding:       '0.9rem 2.5rem',
        }}
      >
        Book Now
      </a>
    </div>
  )
}
