/**
 * About.js
 * ─────────────────────────────────────────────────────────────
 * Two-column section introducing the photographer.
 *
 * Layout:
 *  • Desktop: overlapping portrait images on the left, text on the right
 *  • Mobile:  stacked — images above, text below
 *
 * The gold dot between the two images is a purely decorative accent.
 * Image positions (objectPosition) are tuned per-image in data/content.js
 * so subjects are framed correctly within their fixed containers.
 *
 * Props:
 *  • isMobile (bool) — switches between desktop/mobile layouts
 * ─────────────────────────────────────────────────────────────
 */

import useReveal   from './useReveal'
import { ABOUT }   from '../data/content'

export default function About({ isMobile }) {
  useReveal()

  const containerHeight = isMobile ? 320 : 680

  return (
    <section id="about" style={{ background: 'var(--charcoal)', padding: isMobile ? '5rem 0' : '8rem 0' }}>
      <div style={{
        maxWidth:              1400,
        margin:                '0 auto',
        padding:               isMobile ? '0 1.5rem' : '0 4rem',
        display:               'grid',
        gridTemplateColumns:   isMobile ? '1fr' : '1fr 1fr',
        gap:                   isMobile ? '3rem' : '7rem',
        alignItems:            'center',
      }}>

        {/* ── Overlapping portrait images ── */}
        <div className="reveal" style={{ position: 'relative', height: containerHeight }}>
          {/* Primary image — top-left, taller */}
          <img
            src={ABOUT.images.primary.src}
            alt={ABOUT.images.primary.alt}
            style={{
              position:       'absolute',
              top:            0,
              left:           0,
              width:          '65%',
              height:         '80%',
              objectFit:      'cover',
              objectPosition: ABOUT.images.primary.objPos,
            }}
          />
          {/* Secondary image — bottom-right, overlapping */}
          <img
            src={ABOUT.images.secondary.src}
            alt={ABOUT.images.secondary.alt}
            style={{
              position:       'absolute',
              bottom:         0,
              right:          0,
              width:          '58%',
              height:         '65%',
              objectFit:      'cover',
              objectPosition: ABOUT.images.secondary.objPos,
            }}
          />
          {/* Decorative gold dot at the overlap point */}
          <div style={{ position: 'absolute', top: '38%', left: '55%', width: 16, height: 16, background: 'var(--gold)', borderRadius: '50%' }} />
        </div>

        {/* ── Text content ── */}
        <div>
          <span className="reveal section-label">{ABOUT.label}</span>

          <h2 className="reveal reveal-delay-1 section-heading" style={{ marginBottom: '2rem' }}>
            {ABOUT.heading[0]}<br />
            <em className="heading-accent">{ABOUT.heading[1]}</em>
          </h2>

          {ABOUT.paragraphs.map((para, i) => (
            <p
              key={i}
              className="reveal reveal-delay-2"
              style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, color: 'var(--muted)', marginBottom: i < ABOUT.paragraphs.length - 1 ? '1.2rem' : 0 }}
            >
              {para}
            </p>
          ))}

          {/* Stats row */}
          <div className="reveal reveal-delay-3" style={{ display: 'flex', gap: isMobile ? '2rem' : '3.5rem', marginTop: '3rem', paddingTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.08)', flexWrap: 'wrap' }}>
            {ABOUT.stats.map(({ value, label }) => (
              <div key={value}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '2.6rem', fontWeight: 300, color: 'var(--gold)', lineHeight: 1 }}>{value}</div>
                <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '0.4rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
