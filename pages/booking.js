import Head from 'next/head'
import { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, updateDoc, doc, query, where, orderBy, serverTimestamp } from 'firebase/firestore'
import emailjs from '@emailjs/browser'
import Nav    from '../components/Nav'
import Footer from '../components/Footer'
import { db } from '../lib/firebase'
import { SERVICES, GRADUATION_SERVICES } from '../data/content'

const EMAILJS_SERVICE_ID  = 'service_t12nmb3'
const EMAILJS_PUBLIC_KEY  = 'Qm5Gnh8I1BkGRMIwD'
const EMAILJS_TEMPLATE_NEW = 'template_3h4c4en'

const MOBILE_BREAKPOINT = 768

const STEPS = ['Service', 'Package', 'Date & Time', 'Your Details']

export default function Booking() {
  const [isMobile,  setIsMobile]  = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [step,      setStep]      = useState(1)
  const [service,   setService]   = useState(null)
  const [pkg,       setPkg]       = useState(null)
  const [slots,     setSlots]     = useState([])
  const [slot,      setSlot]      = useState(null)
  const [form,      setForm]      = useState({ name: '', email: '', partnerName: '', venue: '', university: '', ceremonyDate: '', message: '' })
  const [errors,    setErrors]    = useState({})
  const [status,    setStatus]    = useState('idle')
  const [bookingId, setBookingId] = useState(null)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (!service) return
    const fetchSlots = async () => {
      try {
        const q = query(collection(db, 'slots'), where('booked', '==', false))
        const snap = await getDocs(q)
        const today = new Date().toISOString().split('T')[0]
        const all = snap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .filter(s => (s.service === service || s.service === 'both') && s.date >= today)
          .sort((a, b) => a.date !== b.date ? a.date.localeCompare(b.date) : a.time.localeCompare(b.time))
        setSlots(all)
      } catch (e) { console.error(e) }
    }
    fetchSlots()
  }, [service])

  const slotsByDate = slots.reduce((acc, s) => {
    if (!acc[s.date]) acc[s.date] = []
    acc[s.date].push(s)
    return acc
  }, {})

  const packages = service === 'wedding' ? SERVICES : GRADUATION_SERVICES

  const formatDate = (d) => {
    if (!d) return ''
    return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())  e.name  = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (service === 'wedding'    && !form.partnerName.trim()) e.partnerName = 'Required'
    if (service === 'graduation' && !form.university.trim())  e.university  = 'Required'
    return e
  }

  const handleSubmit = async () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStatus('sending')
    try {
      const ref = 'SIM-' + Date.now().toString(36).toUpperCase()
      await addDoc(collection(db, 'bookings'), {
        bookingId: ref, name: form.name, email: form.email,
        service, package: pkg.name, price: pkg.price,
        date: slot.date, time: slot.time,
        partnerName: form.partnerName || '', venue: form.venue || '',
        university: form.university || '', ceremonyDate: form.ceremonyDate || '',
        message: form.message || '', status: 'pending',
        createdAt: serverTimestamp(),
      })
      await updateDoc(doc(db, 'slots', slot.id), { booked: true, bookingId: ref })
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_NEW, {
        to_email:     'simshot93@gmail.com',
        client_name:  form.name,
        client_email: form.email,
        service:      service === 'wedding' ? 'Wedding' : 'Graduation',
        package:      pkg.name,
        price:        pkg.price,
        date:         formatDate(slot.date),
        time:         slot.time,
        booking_id:   ref,
        email_eyebrow:    'New Booking Request',
        email_heading:    'You have a new',
        email_heading_em: 'booking request',
        email_subtext:    `${form.name} has requested a booking. Details below.`,
        status_label:     '● Pending',
        status_color:     '#c9a96e',
        email_body:       `Partner/University: ${form.partnerName || form.university || 'N/A'} · Venue/Ceremony: ${form.venue || form.ceremonyDate || 'N/A'} · Message: ${form.message || 'None'}`,
        cta_text:         'Log in to Admin Dashboard',
        cta_url:          'https://simshotphotography.co.uk/admin',
      }, EMAILJS_PUBLIC_KEY)
      setBookingId(ref)
      setStatus('success')
      setStep(5)
    } catch (e) {
      console.error(e)
      setStatus('error')
    }
  }

  const field = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type={type} value={form[key]} placeholder={placeholder}
        onChange={e => { setForm(p => ({...p, [key]: e.target.value})); setErrors(p => ({...p, [key]: ''})) }}
        style={inputStyle}
      />
      {errors[key] && <span style={{ fontFamily: 'var(--sans)', fontSize: '1rem', color: '#e87070', marginTop: '0.5rem', display: 'block' }}>{errors[key]}</span>}
    </div>
  )

  return (
    <>
      <Head>
        <title>Book a Session — SimShot Photography</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Nav isMobile={isMobile} onHoverOn={() => setIsHovered(true)} onHoverOff={() => setIsHovered(false)} />

      <main style={{ background: 'var(--black)', minHeight: '100vh', paddingTop: '7rem', paddingBottom: '6rem', cursor: 'default' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: isMobile ? '0 1.5rem' : '0 2.5rem' }}>

          {/* Page header */}
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '0.95rem', letterSpacing: '0.45em', textTransform: 'uppercase', color: 'var(--gold)' }}>
              SimShot Photography
            </span>
            <h1 style={{ fontFamily: 'var(--serif)', fontWeight: 300, fontSize: isMobile ? '3.2rem' : '4.5rem', color: 'var(--ivory)', marginTop: '0.6rem', lineHeight: 1.1 }}>
              Book a Session
            </h1>
          </div>

          {/* Step indicators */}
          {step < 5 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0', marginBottom: '4rem' }}>
              {STEPS.map((label, i) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: step > i + 1 ? 'rgba(201,169,110,0.3)' : step === i + 1 ? 'var(--gold)' : 'transparent',
                      border: step <= i + 1 ? '1px solid rgba(201,169,110,0.4)' : 'none',
                      fontFamily: 'var(--sans)', fontSize: '1.05rem',
                      color: step === i + 1 ? 'var(--black)' : 'var(--gold)',
                    }}>
                      {step > i + 1 ? '✓' : i + 1}
                    </div>
                    {!isMobile && (
                      <span style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '0.9rem', letterSpacing: '0.1em', color: step === i + 1 ? 'var(--ivory)' : '#9a9390', whiteSpace: 'nowrap' }}>
                        {label}
                      </span>
                    )}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div style={{ width: isMobile ? 32 : 80, height: 1, background: 'rgba(201,169,110,0.2)', margin: '0 0.75rem', marginBottom: isMobile ? 0 : '1.8rem' }} />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ── Step 1: Service ── */}
          {step === 1 && (
            <div>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.2rem', color: 'var(--cream)', textAlign: 'center', marginBottom: '3rem', lineHeight: 1.7 }}>
                What are you booking for?
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '2rem' }}>
                {[
                  { id: 'wedding',    label: 'Wedding',    sub: 'Capture your most important day',  img: '/images/K-K-6.webp' },
                  { id: 'graduation', label: 'Graduation', sub: 'Celebrate your achievement',       img: '/images/Graduations/Joshua/Josh-1.webp' },
                ].map(s => (
                  <button key={s.id} onClick={() => { setService(s.id); setStep(2) }}
                    style={{ position: 'relative', overflow: 'hidden', height: 320, border: '1px solid rgba(201,169,110,0.3)', cursor: 'pointer', background: 'none', padding: 0, textAlign: 'left', transition: 'border-color 0.3s' }}>
                    <img src={s.img} alt={s.label} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45, pointerEvents: 'none' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,9,8,0.9) 0%, transparent 55%)', pointerEvents: 'none' }} />
                    <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', pointerEvents: 'none' }}>
                      <div style={{ fontFamily: 'var(--serif)', fontSize: '2.6rem', fontWeight: 300, color: 'var(--ivory)' }}>{s.label}</div>
                      <div style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.05rem', color: 'var(--gold)', letterSpacing: '0.1em', marginTop: '0.5rem' }}>{s.sub}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 2: Package ── */}
          {step === 2 && (
            <div>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.2rem', color: 'var(--cream)', textAlign: 'center', marginBottom: '3rem', lineHeight: 1.7 }}>
                Choose your package — select one to see what's included
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '2rem', alignItems: 'start' }}>

                {/* Package list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {packages.map(p => (
                    <button key={p.name} onClick={() => setPkg(p)}
                      style={{ background: pkg?.name === p.name ? 'rgba(201,169,110,0.08)' : 'rgba(255,255,255,0.02)', border: pkg?.name === p.name ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.07)', padding: '1.75rem 2rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.25s' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontFamily: 'var(--serif)', fontSize: '1.7rem', fontWeight: 300, color: 'var(--ivory)' }}>{p.name}</span>
                        <span style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '1.2rem', color: 'var(--gold)' }}>{p.price}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Features panel */}
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(201,169,110,0.15)', padding: '2rem', minHeight: 220 }}>
                  {pkg ? (
                    <>
                      <div style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', fontWeight: 300, color: 'var(--ivory)', marginBottom: '0.3rem' }}>{pkg.name}</div>
                      <div style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.1rem', color: 'var(--gold)', marginBottom: '1.25rem' }}>{pkg.price}</div>
                      {pkg.desc && <p style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.05rem', color: 'var(--cream)', lineHeight: 1.85, marginBottom: '1.25rem' }}>{pkg.desc}</p>}
                      {pkg.features && (
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                          {pkg.features.map(f => (
                            <li key={f} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.05rem', color: 'var(--ivory)' }}>
                              <span style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '0.05rem' }}>✓</span>{f}
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <div style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.05rem', color: '#9a9390', textAlign: 'center', paddingTop: '3rem' }}>
                      Select a package to see what's included
                    </div>
                  )}
                </div>
              </div>

              <div style={navRow}>
                <button onClick={() => { setStep(1); setPkg(null) }} style={backBtn}>← Back</button>
                <button onClick={() => pkg && setStep(3)} style={{ ...nextBtn, opacity: pkg ? 1 : 0.35 }}>Continue →</button>
              </div>
            </div>
          )}

          {/* ── Step 3: Date & Time ── */}
          {step === 3 && (
            <div>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.2rem', color: 'var(--cream)', textAlign: 'center', marginBottom: '3rem', lineHeight: 1.7 }}>
                Choose an available date and time
              </p>

              {Object.keys(slotsByDate).length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3.5rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <p style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.1rem', color: 'var(--cream)', lineHeight: 1.9 }}>
                    No available slots at the moment.<br />Please contact us directly at simshot93@gmail.com
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                  {Object.entries(slotsByDate).map(([date, dateSlots]) => (
                    <div key={date}>
                      <div style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '0.95rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
                        {formatDate(date)}
                      </div>
                      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {dateSlots.map(s => (
                          <button key={s.id} onClick={() => setSlot(s)}
                            style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '1.15rem', padding: '0.8rem 1.75rem', background: slot?.id === s.id ? 'var(--gold)' : 'transparent', color: slot?.id === s.id ? 'var(--black)' : 'var(--cream)', border: slot?.id === s.id ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.12)', cursor: 'pointer', transition: 'all 0.2s' }}>
                            {s.time}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div style={navRow}>
                <button onClick={() => { setStep(2); setSlot(null) }} style={backBtn}>← Back</button>
                <button onClick={() => slot && setStep(4)} style={{ ...nextBtn, opacity: slot ? 1 : 0.35 }}>Continue →</button>
              </div>
            </div>
          )}

          {/* ── Step 4: Details ── */}
          {step === 4 && (
            <div>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.1rem', color: 'var(--cream)', textAlign: 'center', marginBottom: '3rem', lineHeight: 1.7 }}>
                {service === 'wedding' ? 'Wedding' : 'Graduation'} · {pkg?.name} · {formatDate(slot?.date)} at {slot?.time}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '2.5rem' }}>
                {field('name',  'Your Name',      'text',  'Full name')}
                {field('email', 'Email Address',  'email', 'your@email.com')}

                {service === 'wedding' && <>
                  {field('partnerName', "Partner's Name", 'text', "Partner's full name")}
                  {field('venue',       'Venue (if known)', 'text', 'Venue name or location')}
                </>}

                {service === 'graduation' && <>
                  {field('university',   'University',              'text', 'Your university')}
                  {field('ceremonyDate', 'Ceremony Date (if known)', 'text', 'DD/MM/YYYY')}
                </>}

                <div style={{ gridColumn: isMobile ? 'auto' : '1 / -1' }}>
                  <label style={labelStyle}>Anything else we should know?</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm(p => ({...p, message: e.target.value}))}
                    placeholder="Tell us about your vision, special requests, etc."
                    rows={5}
                    style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }}
                  />
                </div>
              </div>

              {status === 'error' && (
                <p style={{ fontFamily: 'var(--sans)', fontSize: '1.05rem', color: '#e87070', textAlign: 'center', marginTop: '1.5rem' }}>
                  Something went wrong. Please try again or contact us directly.
                </p>
              )}

              <div style={navRow}>
                <button onClick={() => setStep(3)} style={backBtn}>← Back</button>
                <button onClick={handleSubmit} disabled={status === 'sending'} style={{ ...nextBtn, opacity: status === 'sending' ? 0.5 : 1 }}>
                  {status === 'sending' ? 'Sending...' : 'Submit Booking'}
                </button>
              </div>
            </div>
          )}

          {/* ── Step 5: Success ── */}
          {step === 5 && (
            <div style={{ textAlign: 'center', padding: isMobile ? '2rem 0' : '4rem 0' }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '5rem', color: 'var(--gold)', marginBottom: '1.75rem', lineHeight: 1 }}>✓</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 300, fontSize: isMobile ? '2.8rem' : '3.6rem', color: 'var(--ivory)', marginBottom: '1.25rem' }}>
                Booking Request Sent!
              </h2>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.15rem', color: 'var(--cream)', lineHeight: 1.9, maxWidth: 520, margin: '0 auto 1.75rem' }}>
                Thank you for your request. Your booking reference is:
              </p>
              <div style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '1.5rem', color: 'var(--gold)', letterSpacing: '0.15em', marginBottom: '2.25rem' }}>
                {bookingId}
              </div>
              <p style={{ fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.1rem', color: 'var(--cream)', lineHeight: 1.9, maxWidth: 520, margin: '0 auto' }}>
                We'll review your request and be in touch shortly to confirm. Please save your reference number.
              </p>
            </div>
          )}

        </div>
      </main>

      <Footer isMobile={isMobile} />
    </>
  )
}

const labelStyle = {
  fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '0.9rem',
  letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)',
  display: 'block', marginBottom: '0.7rem',
}

const inputStyle = {
  width: '100%', background: 'transparent', border: 'none',
  borderBottom: '1px solid rgba(255,255,255,0.25)',
  color: 'var(--ivory)', fontFamily: 'var(--sans)', fontWeight: 400,
  fontSize: '1.2rem', padding: '0.9rem 0', outline: 'none',
}

const navRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '3.5rem' }

const backBtn = {
  fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1rem', letterSpacing: '0.15em',
  textTransform: 'uppercase', color: '#9a9390', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem 0',
}

const nextBtn = {
  fontFamily: 'var(--sans)', fontWeight: 400, fontSize: '1.05rem', letterSpacing: '0.2em',
  textTransform: 'uppercase', color: 'var(--gold)',
  border: '1px solid rgba(201,169,110,0.5)', padding: '1.2rem 3rem',
  background: 'none', cursor: 'pointer', transition: 'all 0.3s',
}
