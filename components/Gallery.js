/**
 * Gallery.js
 * ─────────────────────────────────────────────────────────────
 * Photo gallery section with two layout modes:
 *
 *  Desktop — asymmetric 12-column CSS Grid masonry.
 *    Each item's gridColumn/gridRow is defined in data/content.js,
 *    giving full control over the editorial layout without touching
 *    this component.
 *
 *  Mobile — simple 2-column grid.
 *    The first image spans full width as a hero tile.
 *
 * Clicking any image opens it in the Lightbox.
 * Category filter buttons are shown on desktop only.
 *
 * Props:
 *  • isMobile    (bool) — switches layout mode
 *  • onLightbox  (fn)   — receives image src to open in lightbox
 *  • onHoverOn   (fn)   — cursor ring: enlarge
 *  • onHoverOff  (fn)   — cursor ring: shrink
 * ─────────────────────────────────────────────────────────────
 */

import { useState }                         from 'react'
import useReveal                            from './useReveal'
import { GALLERY_ITEMS, GALLERY_FILTERS }   from '../data/content'

export default function Gallery({ isMobile, onLightbox, onHoverOn, onHoverOff }) {
  useReveal()

  const [activeFilter, setActiveFilter] = useState('All')

  return (
    <section id="gallery" style={{ background: 'var(--black)', padding: isMobile ? '5rem 0' : '8rem 0' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: isMobile ? '0 1.5rem' : '0 4rem' }}>

        {/* Section header + filter buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: isMobile ? '2.5rem' : '5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="reveal section-label">Portfolio</span>
            <h2 className="reveal reveal-delay-1 section-heading">The Work</h2>
          </div>

          {/* Filter buttons — desktop only (too many for narrow screens) */}
          {!isMobile && (
            <div className="reveal" style={{ display: 'flex', gap: '1.8rem' }}>
              {GALLERY_FILTERS.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  onMouseEnter={onHoverOn}
                  onMouseLeave={onHoverOff}
                  style={{
                    fontFamily:   'var(--sans)',
                    fontWeight:   300,
                    fontSize:     '0.72rem',
                    letterSpacing:'0.2em',
                    textTransform:'uppercase',
                    color:         activeFilter === filter ? 'var(--ivory)' : 'var(--muted)',
                    background:   'none',
                    border:       'none',
                    cursor:       'pointer',
                    padding:      '0.4rem 0',
                    borderBottom: activeFilter === filter ? '1px solid var(--gold)' : '1px solid transparent',
                    transition:   'color 0.3s',
                  }}
                >
                  {filter}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Desktop: asymmetric masonry grid ── */}
        {!isMobile ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.2rem', gridAutoRows: '90px' }}>
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={i}
                className="gallery-item reveal"
                onClick={() => onLightbox({ photos: GALLERY_ITEMS.map(g => g.src), index: i })}
                onMouseEnter={onHoverOn}
                onMouseLeave={onHoverOff}
                style={{ gridColumn: item.gridColumn, gridRow: item.gridRow }}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  style={{ objectPosition: item.objPos || 'center center' }}
                />
                <div className="gallery-label">{item.label}</div>
              </div>
            ))}
          </div>
        ) : (
          /* ── Mobile: 2-column grid, first image full-width ── */
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={i}
                className="gallery-item"
                onClick={() => onLightbox({ photos: GALLERY_ITEMS.map(g => g.src), index: i })}
                style={{
                  height:     i === 0 ? 280 : 195,
                  gridColumn: i === 0 ? '1 / -1' : 'auto',   // first item spans both columns
                }}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  style={{ objectPosition: item.objPos || 'center center' }}
                />
                <div className="gallery-label">{item.label}</div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}
