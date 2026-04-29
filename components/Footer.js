/**
 * Footer.js
 * ─────────────────────────────────────────────────────────────
 * Simple footer with logo, copyright, and social links.
 * On mobile the items wrap and centre automatically via flexWrap.
 *
 * Props:
 *  • isMobile   (bool)
 *  • onHoverOn  (fn)
 *  • onHoverOff (fn)
 * ─────────────────────────────────────────────────────────────
 */

import { FOOTER } from '../data/content'

export default function Footer({ isMobile, onHoverOn, onHoverOff }) {
  return (
    <footer style={{
      background:   'var(--black)',
      borderTop:    '1px solid rgba(255,255,255,0.06)',
      padding:       isMobile ? '2.5rem 1.5rem' : '3.5rem 4rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>

        {/* Logo */}
        <img
          src={FOOTER.logo}
          alt="SimShot Photography"
          style={{ height: isMobile ? 36 : 44, opacity: 0.7 }}
        />

        {/* Copyright */}
        <p style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--muted)', textAlign: 'center' }}>
          {FOOTER.copyright}
        </p>

        {/* Social links */}
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {FOOTER.socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="footer-link"
              onMouseEnter={onHoverOn}
              onMouseLeave={onHoverOff}
              style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--muted)', textDecoration: 'none' }}
            >
              {label}
            </a>
          ))}
        </div>

      </div>
    </footer>
  )
}
