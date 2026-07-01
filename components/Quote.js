/**
 * Quote.js
 * ─────────────────────────────────────────────────────────────
 * Full-bleed testimonial section with a background photograph
 * darkened by a semi-transparent overlay.
 *
 * The large decorative quotation mark is rendered via a div
 * (not a CSS pseudo-element) so it participates in the
 * scroll-reveal animation sequence.
 *
 * Props:
 *  • isMobile (bool) — adjusts font sizes and padding
 * ─────────────────────────────────────────────────────────────
 */

import useReveal  from './useReveal'
import { QUOTE }  from '../data/content'

export default function Quote({ isMobile }) {
  useReveal()

  return (
    <section style={{ position: 'relative', padding: isMobile ? '7rem 0' : '10rem 0', background: 'var(--black)', overflow: 'hidden' }}>

      {/* Background image + dark overlay */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src={QUOTE.backgroundImage}
          alt=""
          aria-hidden="true"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.2 }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,9,8,0.7)' }} />
      </div>

      {/* Quote content */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 860, margin: '0 auto', padding: isMobile ? '0 1.5rem' : '0 4rem', textAlign: 'center' }}>

        {/* Decorative opening quotation mark */}
        <div className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: isMobile ? '5rem' : '8rem', color: 'var(--gold)', lineHeight: 0.6, marginBottom: '1.5rem', opacity: 0.35 }}>
          "
        </div>

        <blockquote className="reveal reveal-delay-1" style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 300, lineHeight: 1.45, color: 'var(--ivory)' }}>
          {QUOTE.text}
        </blockquote>

        <cite className="reveal reveal-delay-2" style={{ display: 'block', fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.95rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginTop: '2rem', fontStyle: 'normal' }}>
          — {QUOTE.attribution}
        </cite>

      </div>
    </section>
  )
}
