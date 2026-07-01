import { useState, useEffect } from 'react'

export default function Lightbox({ src, photos, index: initialIndex, onClose }) {
  const isGallery = Array.isArray(photos) && photos.length > 0

  const [current,    setCurrent]    = useState(initialIndex ?? 0)
  const [touchStart, setTouchStart] = useState(null)

  // Sync index when a new photo is opened — hook must be called unconditionally
  useEffect(() => {
    setCurrent(initialIndex ?? 0)
  }, [initialIndex])

  // Keyboard navigation — hook must be called unconditionally
  useEffect(() => {
    if (!isGallery) return
    const onKey = (e) => {
      if (e.key === 'ArrowLeft')  setCurrent((i) => (i - 1 + photos.length) % photos.length)
      if (e.key === 'ArrowRight') setCurrent((i) => (i + 1) % photos.length)
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isGallery, photos?.length, onClose])

  // Early return AFTER all hooks
  const activeSrc = isGallery ? photos[current] : src
  if (!activeSrc) return null

  const prev = (e) => {
    e?.stopPropagation()
    setCurrent((i) => (i - 1 + photos.length) % photos.length)
  }
  const next = (e) => {
    e?.stopPropagation()
    setCurrent((i) => (i + 1) % photos.length)
  }

  const onTouchStart = (e) => setTouchStart(e.touches[0].clientX)
  const onTouchEnd   = (e) => {
    if (touchStart === null || !isGallery) return
    const diff = touchStart - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev()
    setTouchStart(null)
  }

  const arrowStyle = {
    position:   'absolute',
    top:        '50%',
    transform:  'translateY(-50%)',
    fontFamily: 'var(--serif)',
    fontStyle:  'italic',
    fontSize:   '3rem',
    fontWeight: 200,
    color:      'var(--gold)',
    background: 'none',
    border:     'none',
    cursor:     'pointer',
    padding:    '1rem 1.5rem',
    opacity:    0.8,
    zIndex:     2,
    transition: 'opacity 0.2s',
  }

  return (
    <div
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{
        position:       'fixed',
        inset:          0,
        background:     'rgba(10,9,8,0.97)',
        zIndex:         1000,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
      }}
    >
      {/* Close button */}
      <button
        onClick={(e) => { e.stopPropagation(); onClose() }}
        style={{
          position:      'absolute',
          top:           '1.5rem',
          right:         '1.5rem',
          fontFamily:    'var(--sans)',
          fontWeight:    200,
          fontSize:      '0.7rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color:         'var(--gold)',
          border:        '1px solid rgba(201,169,110,0.4)',
          padding:       '0.6rem 1.4rem',
          background:    'none',
          cursor:        'pointer',
        }}
      >
        Close
      </button>

      {/* Prev */}
      {isGallery && (
        <button
          onClick={prev}
          style={{ ...arrowStyle, left: 0 }}
          onMouseEnter={e => e.currentTarget.style.opacity = '1'}
          onMouseLeave={e => e.currentTarget.style.opacity = '0.8'}
        >
          ‹
        </button>
      )}

      {/* Image */}
      <img
        src={activeSrc}
        alt="Gallery image"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '92vw', maxHeight: '90vh', objectFit: 'contain' }}
      />

      {/* Next */}
      {isGallery && (
        <button
          onClick={next}
          style={{ ...arrowStyle, right: 0 }}
          onMouseEnter={e => e.currentTarget.style.opacity = '1'}
          onMouseLeave={e => e.currentTarget.style.opacity = '0.8'}
        >
          ›
        </button>
      )}

      {/* Counter */}
      {isGallery && (
        <p style={{
          position:      'absolute',
          bottom:        '1.5rem',
          left:          '50%',
          transform:     'translateX(-50%)',
          fontFamily:    'var(--sans)',
          fontWeight:    300,
          fontSize:      '0.65rem',
          letterSpacing: '0.2em',
          color:         'rgba(245,238,224,0.35)',
        }}>
          {current + 1} / {photos.length}
        </p>
      )}
    </div>
  )
}
