import Head from 'next/head'
import { useState, useEffect, useCallback } from 'react'
import { collection, getDocs, doc, updateDoc, addDoc, deleteDoc, query, orderBy, serverTimestamp } from 'firebase/firestore'
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth'
import emailjs from '@emailjs/browser'
import { db, auth } from '../lib/firebase'

const EMAILJS_SERVICE_ID = 'service_t12nmb3'
const EMAILJS_PUBLIC_KEY = 'Qm5Gnh8I1BkGRMIwD'

const BOOKING_TEMPLATE_ID = 'template_3h4c4en'

const STATUS_EMAIL_CONTENT = {
  confirmed: {
    email_eyebrow:    'Booking Confirmed',
    email_heading:    'Your booking is',
    email_heading_em: 'confirmed',
    email_subtext:    "We're looking forward to working with you.",
    status_label:     '● Confirmed',
    status_color:     '#6ec97a',
    email_body:       "I'll be in touch shortly to discuss the next steps and arrange payment. Please keep your booking reference safe.",
    cta_text:         'Get in Touch',
    cta_url:          'mailto:simshot93@gmail.com',
  },
  declined: {
    email_eyebrow:    'Booking Update',
    email_heading:    'An update on',
    email_heading_em: 'your request',
    email_subtext:    'Thank you for your interest in SimShot Photography.',
    status_label:     '● Unavailable',
    status_color:     '#e87070',
    email_body:       "Unfortunately I'm unable to accommodate your booking request for this date. This may be due to availability or a scheduling conflict. Please feel free to get in touch to discuss alternative dates.",
    cta_text:         'Get in Touch',
    cta_url:          'mailto:simshot93@gmail.com',
  },
  deposit: {
    email_eyebrow:    'Deposit Received',
    email_heading:    'Your deposit has',
    email_heading_em: 'been received',
    email_subtext:    'Your booking is now fully secured.',
    status_label:     '● Deposit Paid',
    status_color:     '#6ec9b8',
    email_body:       "Your deposit has been received and your booking is fully secured. I'll be in touch closer to the date with all the details.",
    cta_text:         'Get in Touch',
    cta_url:          'mailto:simshot93@gmail.com',
  },
  paid: {
    email_eyebrow:    'Payment Received',
    email_heading:    "You're all",
    email_heading_em: 'set!',
    email_subtext:    'Everything is confirmed and ready to go.',
    status_label:     '● Fully Paid',
    status_color:     '#b88fe8',
    email_body:       "Your full payment has been received — everything is set! I'm looking forward to working with you and will be in touch with the final details soon.",
    cta_text:         'Get in Touch',
    cta_url:          'mailto:simshot93@gmail.com',
  },
}

const STATUS = {
  pending:   { label: 'Pending',                  color: '#c9a96e' },
  confirmed: { label: 'Confirmed',                color: '#6ec97a' },
  declined:  { label: 'Declined',                 color: '#e87070' },
  deposit:   { label: 'Confirmed + Deposit Paid', color: '#6ec9b8' },
  paid:      { label: 'Confirmed + Full Payment', color: '#b88fe8' },
}

const TRANSITIONS = {
  pending:   ['confirmed', 'declined'],
  confirmed: ['deposit',   'declined'],
  declined:  [],
  deposit:   ['paid'],
  paid:      [],
}

export default function Admin() {
  const [authed,      setAuthed]      = useState(false)
  const [authChecked, setAuthChecked] = useState(false)
  const [email,       setEmail]       = useState('')
  const [password,    setPassword]    = useState('')
  const [loginError,  setLoginError]  = useState('')
  const [loggingIn,   setLoggingIn]   = useState(false)
  const [tab,         setTab]         = useState('bookings')
  const [bookings,    setBookings]    = useState([])
  const [slots,       setSlots]       = useState([])
  const [filter,      setFilter]      = useState('all')
  const [expanded,    setExpanded]    = useState(null)
  const [loading,     setLoading]     = useState(false)
  const [isMobile,    setIsMobile]    = useState(false)
  const [newSlot,     setNewSlot]     = useState({ date: '', time: '', service: 'both' })
  const [actionMsg,   setActionMsg]   = useState('')

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, user => {
      setAuthed(!!user)
      setAuthChecked(true)
    })
    return unsub
  }, [])

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    try {
      const snap = await getDocs(query(collection(db, 'bookings'), orderBy('createdAt', 'desc')))
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    } catch (e) { console.error(e) }
    setLoading(false)
  }, [])

  const fetchSlots = useCallback(async () => {
    try {
      const snap = await getDocs(collection(db, 'slots'))
      const all = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      all.sort((a, b) => a.date !== b.date ? a.date.localeCompare(b.date) : a.time.localeCompare(b.time))
      setSlots(all)
    } catch (e) { console.error(e) }
  }, [])

  useEffect(() => {
    if (authed) { fetchBookings(); fetchSlots() }
  }, [authed, fetchBookings, fetchSlots])

  const handleLogin = async () => {
    setLoginError('')
    setLoggingIn(true)
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password)
    } catch (e) {
      setLoginError('Incorrect email or password')
    }
    setLoggingIn(false)
  }

  const handleLogout = () => signOut(auth)

  const handleStatusChange = async (booking, newStatus) => {
    try {
      await updateDoc(doc(db, 'bookings', booking.id), { status: newStatus })
      const emailContent = STATUS_EMAIL_CONTENT[newStatus]
      if (emailContent) {
        await emailjs.send(EMAILJS_SERVICE_ID, BOOKING_TEMPLATE_ID, {
          to_email:     booking.email,
          client_name:  booking.name,
          client_email: booking.email,
          service:      booking.service === 'wedding' ? 'Wedding' : 'Graduation',
          package:      booking.package,
          date:         formatDate(booking.date),
          time:         booking.time,
          booking_id:   booking.bookingId,
          ...emailContent,
        }, EMAILJS_PUBLIC_KEY)
      }
      setBookings(prev => prev.map(b => b.id === booking.id ? { ...b, status: newStatus } : b))
      setActionMsg(`Status updated to "${STATUS[newStatus].label}" — email sent to client.`)
      setTimeout(() => setActionMsg(''), 4000)
    } catch (e) {
      console.error(e)
      setActionMsg('Failed to update. Please try again.')
      setTimeout(() => setActionMsg(''), 4000)
    }
  }

  const handleAddSlot = async () => {
    if (!newSlot.date || !newSlot.time) return
    try {
      await addDoc(collection(db, 'slots'), { ...newSlot, booked: false, createdAt: serverTimestamp() })
      setNewSlot(p => ({ ...p, time: '' }))
      fetchSlots()
    } catch (e) { console.error(e) }
  }

  const handleDeleteSlot = async (id) => {
    try { await deleteDoc(doc(db, 'slots', id)); fetchSlots() }
    catch (e) { console.error(e) }
  }

  const formatDate = (d) => {
    if (!d) return ''
    return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  }

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)

  // ── Login screen ──────────────────────────────────────────────
  if (!authed) {
    if (!authChecked) {
      return <div style={{ background: 'var(--black)', minHeight: '100vh' }} />
    }
    return (
      <div style={{ background: 'var(--black)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 320, textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--serif)', fontSize: '2rem', color: 'var(--ivory)', marginBottom: '0.25rem' }}>Admin</div>
          <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '2.5rem' }}>
            SimShot Photography
          </div>
          <input
            type="email" value={email} placeholder="Email"
            onChange={e => { setEmail(e.target.value); setLoginError('') }}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)', color: 'var(--ivory)', fontFamily: 'var(--sans)', fontSize: '0.9rem', padding: '0.6rem 0', outline: 'none', textAlign: 'center', marginBottom: '1rem' }}
          />
          <input
            type="password" value={password} placeholder="Password"
            onChange={e => { setPassword(e.target.value); setLoginError('') }}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)', color: 'var(--ivory)', fontFamily: 'var(--sans)', fontSize: '0.9rem', padding: '0.6rem 0', outline: 'none', textAlign: 'center', marginBottom: loginError ? '0.75rem' : '1.75rem' }}
          />
          {loginError && <div style={{ fontFamily: 'var(--sans)', fontSize: '0.72rem', color: '#e87070', marginBottom: '1rem' }}>{loginError}</div>}
          <button onClick={handleLogin} disabled={loggingIn}
            style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', border: '1px solid rgba(201,169,110,0.5)', padding: '0.9rem 2.5rem', background: 'none', cursor: 'pointer', opacity: loggingIn ? 0.5 : 1 }}>
            {loggingIn ? 'Signing in...' : 'Login'}
          </button>
        </div>
      </div>
    )
  }

  // ── Dashboard ─────────────────────────────────────────────────
  return (
    <>
      <Head><title>Admin — SimShot Photography</title></Head>
      <div style={{ background: 'var(--black)', minHeight: '100vh', color: 'var(--ivory)' }}>

        {/* Top bar */}
        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', color: 'var(--ivory)' }}>SimShot <span style={{ color: 'var(--gold)' }}>Admin</span></div>
          <button onClick={handleLogout}
            style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
            Logout
          </button>
        </div>

        {/* Action message */}
        {actionMsg && (
          <div style={{ background: 'rgba(201,169,110,0.1)', borderBottom: '1px solid rgba(201,169,110,0.2)', padding: '0.75rem 2rem', fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.78rem', color: 'var(--gold)' }}>
            {actionMsg}
          </div>
        )}

        <div style={{ maxWidth: 1100, margin: '0 auto', padding: isMobile ? '1.5rem' : '2rem 2rem' }}>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '2rem' }}>
            {[['bookings', 'Bookings'], ['slots', 'Manage Slots']].map(([id, label]) => (
              <button key={id} onClick={() => setTab(id)}
                style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: tab === id ? 'var(--gold)' : 'var(--muted)', background: 'none', border: 'none', borderBottom: tab === id ? '1px solid var(--gold)' : '1px solid transparent', padding: '0.75rem 0', cursor: 'pointer', marginBottom: -1 }}>
                {label}
              </button>
            ))}
          </div>

          {/* ── Bookings tab ── */}
          {tab === 'bookings' && (
            <div>
              {/* Stats */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
                <button onClick={() => setFilter('all')}
                  style={{ ...statCard, borderColor: filter === 'all' ? 'rgba(201,169,110,0.4)' : 'rgba(255,255,255,0.06)', background: filter === 'all' ? 'rgba(201,169,110,0.06)' : 'transparent' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.6rem', color: 'var(--gold)' }}>{bookings.length}</div>
                  <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '0.2rem' }}>Total</div>
                </button>
                {Object.entries(STATUS).map(([key, { label, color }]) => (
                  <button key={key} onClick={() => setFilter(key)}
                    style={{ ...statCard, borderColor: filter === key ? color : 'rgba(255,255,255,0.06)', background: filter === key ? 'rgba(255,255,255,0.03)' : 'transparent' }}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: '1.6rem', color }}>{bookings.filter(b => b.status === key).length}</div>
                    <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '0.2rem' }}>{label}</div>
                  </button>
                ))}
              </div>

              <button onClick={fetchBookings}
                style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', background: 'none', border: '1px solid rgba(255,255,255,0.07)', padding: '0.45rem 1rem', cursor: 'pointer', marginBottom: '1.25rem' }}>
                Refresh
              </button>

              {loading && <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, color: 'var(--muted)', fontSize: '0.82rem', padding: '1rem 0' }}>Loading...</div>}

              {/* Booking rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {filtered.length === 0 && !loading && (
                  <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, color: 'var(--muted)', fontSize: '0.85rem', textAlign: 'center', padding: '3rem', border: '1px solid rgba(255,255,255,0.04)' }}>
                    No bookings found.
                  </div>
                )}

                {filtered.map(b => (
                  <div key={b.id} style={{ border: '1px solid rgba(255,255,255,0.06)', background: expanded === b.id ? 'rgba(255,255,255,0.02)' : 'transparent', transition: 'background 0.2s' }}>

                    {/* Summary row */}
                    <button onClick={() => setExpanded(expanded === b.id ? null : b.id)}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', flexWrap: 'wrap' }}>
                      <div style={{ flex: '1 1 160px' }}>
                        <div style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.88rem', color: 'var(--ivory)' }}>{b.name}</div>
                        <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.15rem' }}>{b.email}</div>
                      </div>
                      <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.72rem', color: 'var(--muted)', flex: '1 1 130px' }}>
                        {formatDate(b.date)} · {b.time}
                      </div>
                      <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.7rem', color: 'var(--muted)', textTransform: 'capitalize', flex: '0 0 80px' }}>
                        {b.service}
                      </div>
                      <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.65rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: STATUS[b.status]?.color || 'var(--muted)', flex: '1 1 140px' }}>
                        {STATUS[b.status]?.label || b.status}
                      </div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>{expanded === b.id ? '▲' : '▼'}</div>
                    </button>

                    {/* Expanded details */}
                    {expanded === b.id && (
                      <div style={{ padding: '0 1.25rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '0.85rem 2.5rem', marginTop: '1.25rem', marginBottom: '1.75rem' }}>
                          {[
                            ['Booking Ref',    b.bookingId],
                            ['Package',        `${b.package} — ${b.price}`],
                            b.partnerName  && ['Partner',        b.partnerName],
                            b.venue        && ['Venue',          b.venue],
                            b.university   && ['University',     b.university],
                            b.ceremonyDate && ['Ceremony Date',  b.ceremonyDate],
                            b.message      && ['Message',        b.message],
                          ].filter(Boolean).map(([label, value]) => (
                            <div key={label}>
                              <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.3rem' }}>{label}</div>
                              <div style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.82rem', color: 'var(--cream)', lineHeight: 1.6 }}>{value}</div>
                            </div>
                          ))}
                        </div>

                        {/* Status actions */}
                        {TRANSITIONS[b.status]?.length > 0 && (
                          <div>
                            <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.75rem' }}>
                              Update Status
                            </div>
                            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                              {TRANSITIONS[b.status].map(next => (
                                <button key={next} onClick={() => handleStatusChange(b, next)}
                                  style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.7rem', letterSpacing: '0.1em', color: STATUS[next].color, border: `1px solid ${STATUS[next].color}`, padding: '0.5rem 1.1rem', background: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}>
                                  → {STATUS[next].label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Slots tab ── */}
          {tab === 'slots' && (
            <div>
              {/* Add slot */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(201,169,110,0.15)', padding: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.25rem' }}>
                  Add Available Slot
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
                  <div>
                    <label style={slotLabel}>Date</label>
                    <input type="date" value={newSlot.date} min={new Date().toISOString().split('T')[0]}
                      onChange={e => setNewSlot(p => ({...p, date: e.target.value}))} style={slotInput} />
                  </div>
                  <div>
                    <label style={slotLabel}>Time</label>
                    <input type="time" value={newSlot.time}
                      onChange={e => setNewSlot(p => ({...p, time: e.target.value}))} style={slotInput} />
                  </div>
                  <div>
                    <label style={slotLabel}>For</label>
                    <select value={newSlot.service} onChange={e => setNewSlot(p => ({...p, service: e.target.value}))} style={{ ...slotInput, WebkitAppearance: 'none' }}>
                      <option value="both">Both Services</option>
                      <option value="wedding">Wedding Only</option>
                      <option value="graduation">Graduation Only</option>
                    </select>
                  </div>
                  <button onClick={handleAddSlot}
                    style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', border: '1px solid rgba(201,169,110,0.5)', padding: '0.7rem 1.25rem', background: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    + Add
                  </button>
                </div>
              </div>

              {/* Slots list */}
              <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
                All Slots ({slots.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {slots.length === 0 && (
                  <div style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.82rem', color: 'var(--muted)', textAlign: 'center', padding: '2.5rem', border: '1px solid rgba(255,255,255,0.04)' }}>
                    No slots added yet.
                  </div>
                )}
                {slots.map(s => (
                  <div key={s.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', border: '1px solid rgba(255,255,255,0.06)', opacity: s.booked ? 0.4 : 1, flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.82rem', color: 'var(--ivory)' }}>{formatDate(s.date)}</span>
                      <span style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.82rem', color: 'var(--cream)' }}>{s.time}</span>
                      <span style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)' }}>{s.service}</span>
                      {s.booked && <span style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.65rem', letterSpacing: '0.1em', color: '#e87070' }}>Booked</span>}
                    </div>
                    {!s.booked && (
                      <button onClick={() => handleDeleteSlot(s.id)}
                        style={{ fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#e87070', background: 'none', border: 'none', cursor: 'pointer' }}>
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  )
}

const statCard = {
  border: '1px solid', padding: '0.85rem 1.1rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', background: 'transparent',
}

const slotLabel = {
  fontFamily: 'var(--sans)', fontWeight: 200, fontSize: '0.6rem', letterSpacing: '0.22em',
  textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: '0.5rem',
}

const slotInput = {
  width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
  color: 'var(--ivory)', fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '0.85rem',
  padding: '0.6rem 0.75rem', outline: 'none', colorScheme: 'dark',
}
