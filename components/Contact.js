/**
 * Contact.js
 * ─────────────────────────────────────────────────────────────
 * Two-column contact section.
 * Left column:  intro text + contact details (email, phone, location)
 * Right column: enquiry form with underline-style inputs
 *
 * Desktop: side-by-side columns with generous gap
 * Mobile:  stacked — text first, form below
 *
 * Note: the form currently has no submit handler — wire up to
 * a service like Formspree, EmailJS, or a Next.js API route.
 *
 * Props:
 *  • isMobile   (bool)
 *  • onHoverOn  (fn)
 *  • onHoverOff (fn)
 * ─────────────────────────────────────────────────────────────
 */

import useReveal    from './useReveal'
import { CONTACT }  from '../data/content'

/** Inline style shared across all text inputs and the textarea */
const inputStyle = {
  width:         '100%',
  background:    'transparent',
  border:        'none',
  borderBottom:  '1px solid rgba(255,255,255,0.15)',
  padding:       '0.75rem 0',
  fontFamily:    'var(--sans)',
  fontWeight:    300,
  fontSize:      '0.9rem',
  color:         'var(--ivory)',
  outline:       'none',
  transition:    'border-color 0.3s',
}

/** Inline style for form field labels */
const labelStyle = {
  display:       'block',
  fontFamily:    'var(--sans)',
  fontWeight:    200,
  fontSize:      '0.62rem',
  letterSpacing: '0.3em',
  textTransform: 'uppercase',
  color:         'var(--gold)',
  marginBottom:  '0.7rem',
}

/** Helper — returns a placeholder string for each field name */
function getPlaceholder(field) {
  if (field === 'Email Address') return 'your@email.com'
  if (field === 'Wedding Date')  return 'DD / MM / YYYY'
  return 'Full name'
}

export default function Contact({ isMobile, onHoverOn, onHoverOff }) {
  useReveal()

  return (
    <section id="contact" style={{ background: 'var(--charcoal)', padding: isMobile ? '5rem 0' : '8rem 0' }}>
      <div style={{
        maxWidth:            1400,
        margin:              '0 auto',
        padding:             isMobile ? '0 1.5rem' : '0 4rem',
        display:             'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap:                 isMobile ? '3.5rem' : '7rem',
      }}>

        {/* ── Left: intro + contact details ── */}
        <div>
          <span className="reveal section-label">{CONTACT.label}</span>

          <h2 className="reveal reveal-delay-1 section-heading" style={{ marginBottom: '1.8rem' }}>
            {CONTACT.heading[0]}<br />
            <em className="heading-accent">
              {CONTACT.heading[1]}<br />{CONTACT.heading[2]}
            </em>
          </h2>

          <p className="reveal reveal-delay-2" style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, color: 'var(--muted)', maxWidth: 400 }}>
            {CONTACT.intro}
          </p>

          {/* Contact detail rows */}
          <div className="reveal reveal-delay-3" style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {CONTACT.details.map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', minWidth: 70, paddingTop: '0.15rem' }}>
                  {label}
                </span>
                <span style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.9rem', color: 'var(--cream)' }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: enquiry form ── */}
        <div className="reveal reveal-delay-1">

          {/* Text input fields */}
          {CONTACT.formFields.map((field) => (
            <div key={field} style={{ marginBottom: '1.8rem' }}>
              <label style={labelStyle}>{field}</label>
              <input
                type={field === 'Email Address' ? 'email' : 'text'}
                placeholder={getPlaceholder(field)}
                style={inputStyle}
              />
            </div>
          ))}

          {/* Message textarea */}
          <div style={{ marginBottom: '1.8rem' }}>
            <label style={labelStyle}>Tell Us About Your Day</label>
            <textarea
              rows={5}
              placeholder="Venue, vision, anything that inspires you..."
              style={{ ...inputStyle, resize: 'none', lineHeight: 1.7 }}
            />
          </div>

          {/* Submit button */}
          <button
            onMouseEnter={onHoverOn}
            onMouseLeave={onHoverOff}
            style={{
              fontFamily:    'var(--sans)',
              fontWeight:    300,
              fontSize:      '0.75rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color:         'var(--black)',
              background:    'var(--gold)',
              border:        'none',
              padding:       '1.1rem 3rem',
              cursor:        'pointer',
              marginTop:     '0.5rem',
              width:          isMobile ? '100%' : 'auto',
              transition:    'background 0.3s',
            }}
          >
            Send Enquiry
          </button>

        </div>
      </div>
    </section>
  )
}
