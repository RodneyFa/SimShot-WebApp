/**
 * Hero.js
 * ─────────────────────────────────────────────────────────────
 * Full-viewport opening section with animated background image
 * and staggered text reveal.
 *
 * Animations (defined in globals.css):
 *  • Background image: slow Ken Burns zoom-out on load
 *  • Text lines: sequential fadeUp with CSS animation-delay
 *  • Scroll indicator: looping pulse on the vertical line
 *
 * All content is pulled from data/content.js → HERO.
 * ─────────────────────────────────────────────────────────────
 */

import { HERO } from '../data/content'

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position:       'relative',
        width:          '100%',
        height:         '100svh',   // svh = safe viewport height (accounts for mobile browser chrome)
        minHeight:      600,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        overflow:       'hidden',
      }}
    >
      {/* Background image + gradient overlay */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src={HERO.backgroundImage}
          alt=""
          aria-hidden="true"
          className="hero-bg-img"
          style={{
            width:          '100%',
            height:         '100%',
            objectFit:      'cover',
            objectPosition: 'center 20%',
            opacity:        0.6,
          }}
        />
        {/* Dark gradient — heavier at bottom so text stays readable */}
        <div style={{
          position:   'absolute',
          inset:      0,
          background: 'linear-gradient(to bottom, rgba(10,9,8,0.25) 0%, rgba(10,9,8,0.05) 35%, rgba(10,9,8,0.8) 100%)',
        }} />
      </div>

      {/* Centred text content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 1.5rem', width: '100%' }}>
        <p className="hero-eyebrow" style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.72rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem' }}>
          {HERO.eyebrow}
        </p>

        <h1 className="hero-title" style={{ fontFamily: 'var(--serif)', fontWeight: 300, fontSize: 'clamp(3.2rem, 11vw, 9rem)', lineHeight: 0.92, letterSpacing: '-0.02em', marginBottom: '2rem' }}>
          {HERO.titleLine1}<br />
          <em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>{HERO.titleLine2}</em><br />
          {HERO.titleLine3}
        </h1>

        <p className="hero-sub" style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: 'clamp(0.85rem, 2.5vw, 1rem)', letterSpacing: '0.15em', color: 'var(--cream)' }}>
          {HERO.subtitle}
        </p>
      </div>

      {/* Animated scroll indicator */}
      <div className="hero-scroll" style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.7rem' }}>
        <span style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          Scroll
        </span>
        <div className="scroll-line" style={{ width: 1, height: 56, background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
      </div>
    </section>
  )
}
