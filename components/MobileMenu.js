import { useState } from 'react'
import { NAV_LINKS } from '../data/content'

export default function MobileMenu({ onClose, onHoverOn, onHoverOff }) {
  const [expanded, setExpanded] = useState(null)

  const toggle = (label) =>
    setExpanded((prev) => (prev === label ? null : label))

  return (
    <div className="mobile-menu">
      {NAV_LINKS.map((link) =>
        link.children ? (
          <div key={link.label} style={{ width: '100%', textAlign: 'center' }}>
            {/* Parent — tapping toggles children */}
            <button
              onClick={() => toggle(link.label)}
              className="mobile-menu-link"
              style={{
                background:    'none',
                border:        'none',
                cursor:        'pointer',
                width:         '100%',
                display:       'flex',
                alignItems:    'center',
                justifyContent:'center',
                gap:           '0.5rem',
              }}
            >
              {link.label}
              <span style={{
                display:      'inline-block',
                fontSize:     '0.6rem',
                color:        'var(--gold)',
                transform:    expanded === link.label ? 'rotate(180deg)' : 'rotate(0deg)',
                transition:   'transform 0.3s',
                marginTop:    '2px',
              }}>
                ▼
              </span>
            </button>

            {/* Children */}
            {expanded === link.label && (
              <div style={{
                display:       'flex',
                flexDirection: 'column',
                alignItems:    'center',
                gap:           '0.25rem',
                marginBottom:  '0.5rem',
              }}>
                {link.children.map((child) => (
                  <a
                    key={child.label}
                    href={child.href}
                    onClick={onClose}
                    style={{
                      fontFamily:    'var(--sans)',
                      fontWeight:    300,
                      fontSize:      '0.8rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color:         'rgba(245,238,224,0.6)',
                      textDecoration:'none',
                      padding:       '0.4rem 0',
                    }}
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ) : (
          <a
            key={link.label}
            href={link.href}
            className="mobile-menu-link"
            onClick={onClose}
          >
            {link.label}
          </a>
        )
      )}

      {/* Book Now CTA */}
      <a
        href="/#contact"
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
