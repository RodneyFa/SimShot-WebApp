/**
 * Contact.js
 * ─────────────────────────────────────────────────────────────
 * Two-column contact section with:
 *  - Client-side form validation (required fields, email format)
 *  - EmailJS integration to send enquiries directly to inbox
 *  - Success / error feedback states
 *
 * Setup required:
 *  1. npm install @emailjs/browser
 *  2. Create a free account at emailjs.com
 *  3. Replace the three EMAILJS_ constants below with your
 *     Service ID, Template ID, and Public Key
 *
 * Desktop: side-by-side columns with generous gap
 * Mobile:  stacked — text first, form below
 *
 * Props:
 *  • isMobile   (bool)
 *  • onHoverOn  (fn)
 *  • onHoverOff (fn)
 * ─────────────────────────────────────────────────────────────
 */

import { useState, useRef }  from 'react'
import emailjs               from '@emailjs/browser'
import useReveal             from './useReveal'
import { CONTACT }           from '../data/content'

const EMAILJS_SERVICE_ID  = 'service_t12nmb3'
const EMAILJS_TEMPLATE_ID = 'template_dj4k6id'  
const EMAILJS_PUBLIC_KEY  = 'Qm5Gnh8I1BkGRMIwD'    

// ── Shared styles ─────────────────────────────────────────────

/** Underline-style input used for all text inputs and textarea */
const inputBaseStyle = {
  width:        '100%',
  background:   'transparent',
  border:       'none',
  padding:      '0.75rem 0',
  fontFamily:   'var(--sans)',
  fontWeight:   300,
  fontSize:     '0.9rem',
  color:        'var(--ivory)',
  outline:      'none',
  transition:   'border-color 0.3s',
}

/** Label above each form field */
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

// ── Validation helpers ────────────────────────────────────────

/** Returns true if the string is a valid email address */
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

/** Returns true if the string matches DD/MM/YYYY format */
const isValidDate = (date) => /^\d{2}\/\d{2}\/\d{4}$/.test(date)

/**
 * validateForm
 * Runs all validation rules and returns an errors object.
 * An empty object means the form is valid.
 */
function validateForm({ name, email, weddingDate, message }) {
  const errors = {}

  if (!name.trim())
    errors.name = 'Please enter your full name'

  if (!email.trim())
    errors.email = 'Please enter your email address'
  else if (!isValidEmail(email))
    errors.email = 'Please enter a valid email address'

  if (!weddingDate.trim())
    errors.weddingDate = 'Please enter your wedding date'
  else if (!isValidDate(weddingDate))
    errors.weddingDate = 'Please use DD/MM/YYYY format'

  if (!message.trim())
    errors.message = 'Please tell us a little about your day'
  else if (message.trim().length < 20)
    errors.message = 'Please add a little more detail (at least 20 characters)'

  return errors
}

// ── Component ─────────────────────────────────────────────────

export default function Contact({ isMobile, onHoverOn, onHoverOff }) {
  useReveal()

  const formRef = useRef()

  // Form field values
  const [fields, setFields] = useState({
    name:        '',
    email:       '',
    weddingDate: '',
    message:     '',
  })

  // Validation error messages — empty string means no error
  const [errors, setErrors] = useState({})

  // Submission state: 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle')

  /** Update a single field value and clear its error on change */
  const handleChange = (field) => (e) => {
    setFields((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  /** Validate all fields then send via EmailJS if valid */
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Run validation — stop if any errors found
    const validationErrors = validateForm(fields)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('sending')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    fields.name,
          from_email:   fields.email,
          wedding_date: fields.weddingDate,
          message:      fields.message,
        },
        EMAILJS_PUBLIC_KEY
      )

      setStatus('success')
      // Reset form fields after successful send
      setFields({ name: '', email: '', weddingDate: '', message: '' })

    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  // ── Render ──────────────────────────────────────────────────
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

          {/* Success banner */}
          {status === 'success' && (
            <div style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.3)', padding: '1.5rem', marginBottom: '2rem' }}>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.9rem', color: 'var(--gold)', lineHeight: 1.7 }}>
                Thank you — your enquiry has been sent. We'll be in touch within 48 hours.
              </p>
            </div>
          )}

          {/* Error banner */}
          {status === 'error' && (
            <div style={{ background: 'rgba(255,80,80,0.08)', border: '1px solid rgba(255,80,80,0.2)', padding: '1.5rem', marginBottom: '2rem' }}>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.9rem', color: '#ff6b6b', lineHeight: 1.7 }}>
                Something went wrong. Please try again or email us directly.
              </p>
            </div>
          )}

          <form ref={formRef} onSubmit={handleSubmit} noValidate>

            {/* Name field */}
            <div style={{ marginBottom: '1.8rem' }}>
              <label style={labelStyle}>Your Name</label>
              <input
                type="text"
                placeholder="Full name"
                value={fields.name}
                onChange={handleChange('name')}
                style={{ ...inputBaseStyle, borderBottom: `1px solid ${errors.name ? '#ff6b6b' : 'rgba(255,255,255,0.15)'}` }}
              />
              {errors.name && <ErrorMessage text={errors.name} />}
            </div>

            {/* Email field */}
            <div style={{ marginBottom: '1.8rem' }}>
              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={fields.email}
                onChange={handleChange('email')}
                style={{ ...inputBaseStyle, borderBottom: `1px solid ${errors.email ? '#ff6b6b' : 'rgba(255,255,255,0.15)'}` }}
              />
              {errors.email && <ErrorMessage text={errors.email} />}
            </div>

            {/* Wedding date field */}
            <div style={{ marginBottom: '1.8rem' }}>
              <label style={labelStyle}>Wedding Date</label>
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                value={fields.weddingDate}
                onChange={handleChange('weddingDate')}
                style={{ ...inputBaseStyle, borderBottom: `1px solid ${errors.weddingDate ? '#ff6b6b' : 'rgba(255,255,255,0.15)'}` }}
              />
              {errors.weddingDate && <ErrorMessage text={errors.weddingDate} />}
            </div>

            {/* Message field */}
            <div style={{ marginBottom: '1.8rem' }}>
              <label style={labelStyle}>Tell Us About Your Day</label>
              <textarea
                rows={5}
                placeholder="Venue, vision, anything that inspires you..."
                value={fields.message}
                onChange={handleChange('message')}
                style={{ ...inputBaseStyle, borderBottom: `1px solid ${errors.message ? '#ff6b6b' : 'rgba(255,255,255,0.15)'}`, resize: 'none', lineHeight: 1.7 }}
              />
              {errors.message && <ErrorMessage text={errors.message} />}
            </div>

            {/* Submit button — disabled while sending */}
            <button
              type="submit"
              disabled={status === 'sending'}
              onMouseEnter={onHoverOn}
              onMouseLeave={onHoverOff}
              style={{
                fontFamily:    'var(--sans)',
                fontWeight:    300,
                fontSize:      '0.75rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color:         'var(--black)',
                background:    status === 'sending' ? 'var(--muted)' : 'var(--gold)',
                border:        'none',
                padding:       '1.1rem 3rem',
                cursor:        status === 'sending' ? 'not-allowed' : 'pointer',
                marginTop:     '0.5rem',
                width:          isMobile ? '100%' : 'auto',
                transition:    'background 0.3s',
              }}
            >
              {status === 'sending' ? 'Sending...' : 'Send Enquiry'}
            </button>

          </form>
        </div>
      </div>
    </section>
  )
}

// ── Sub-components ────────────────────────────────────────────

/**
 * ErrorMessage
 * Small red validation message shown beneath an invalid field.
 */
function ErrorMessage({ text }) {
  return (
    <p style={{
      fontFamily:    'var(--sans)',
      fontWeight:    300,
      fontSize:      '0.72rem',
      color:         '#ff6b6b',
      marginTop:     '0.5rem',
      letterSpacing: '0.05em',
    }}>
      {text}
    </p>
  )
}