/**
 * Lightbox.js
 * ─────────────────────────────────────────────────────────────
 * Full-screen image viewer. Rendered when a gallery image is clicked.
 *
 * Behaviour:
 *  • Clicking the dark overlay closes the lightbox
 *  • Clicking the "Close" button also closes it
 *  • The image is constrained to 92vw × 90vh and preserves its ratio
 *
 * Props:
 *  • src     (string) — image URL to display
 *  • onClose (fn)     — called when the user dismisses the lightbox
 * ─────────────────────────────────────────────────────────────
 */

export default function Lightbox({ src, onClose }) {
  if (!src) return null

  return (
    /* Clicking the backdrop closes the lightbox */
    <div
      onClick={onClose}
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
      {/* Close button — stops propagation so clicking it doesn't bubble to backdrop */}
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

      {/* Full-resolution image */}
      <img
        src={src}
        alt="Gallery image"
        style={{ maxWidth: '92vw', maxHeight: '90vh', objectFit: 'contain' }}
      />
    </div>
  )
}
