/**
 * Services.js
 * ─────────────────────────────────────────────────────────────
 * Three-column grid of photography packages.
 * Desktop: side-by-side cards.
 * Mobile:  single-column stack.
 *
 * Card hover effect (gold shimmer + border) is handled in globals.css
 * via the .service-card class.
 *
 * Props:
 *  • isMobile   (bool)
 *  • onHoverOn  (fn)
 *  • onHoverOff (fn)
 * ─────────────────────────────────────────────────────────────
 */

import useReveal     from './useReveal'
import { SERVICES }  from '../data/content'

export default function Services({ isMobile, onHoverOn, onHoverOff }) {
  useReveal()

  return (
    <section id="services" style={{ background: 'var(--charcoal)', padding: isMobile ? '5rem 0' : '8rem 0' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: isMobile ? '0 1.5rem' : '0 4rem' }}>

        <span className="reveal section-label">What We Offer</span>
        <h2 className="reveal reveal-delay-1 section-heading">Our Collections</h2>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '4rem' }}>
          {SERVICES.map((service, i) => (
            <div
              key={service.num}
              className={`service-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
              onMouseEnter={onHoverOn}
              onMouseLeave={onHoverOff}
              style={{ padding: isMobile ? '2rem' : '3rem' }}
            >
              {/* Large decorative number — low opacity gold */}
              <div style={{ fontFamily: 'var(--serif)', fontSize: '4.5rem', fontWeight: 300, color: 'rgba(201,169,110,0.15)', lineHeight: 1, marginBottom: '1.2rem' }}>
                {service.num}
              </div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '1.7rem', fontWeight: 300, marginBottom: '1rem' }}>
                {service.name}
              </div>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.88rem', lineHeight: 1.8, color: 'var(--muted)' }}>
                {service.desc}
              </p>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '1.15rem', color: 'var(--gold)', marginTop: '1.8rem' }}>
                {service.price}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
