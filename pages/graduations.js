import Head from 'next/head'
import { useEffect, useState } from 'react'
import Nav      from '../components/Nav'
import Footer   from '../components/Footer'
import Cursor   from '../components/Cursor'
import Lightbox from '../components/Lightbox'
import { GRADUATIONS_TESTIMONIALS, GRADUATION_SERVICES, BOOKING_URL } from '../data/content'

const MOBILE_BREAKPOINT = 768

export default function Graduations() {
  const [isMobile,   setIsMobile]   = useState(false)
  const [isHovered,  setIsHovered]  = useState(false)
  const [lightbox,   setLightbox]   = useState(null)
  const [selected,   setSelected]   = useState(0)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const handleHoverOn  = () => setIsHovered(true)
  const handleHoverOff = () => setIsHovered(false)

  return (
    <>
      <Head>
        <title>Graduations — SimShot Photography</title>
        <meta name="description" content="Graduation photography that captures your achievement with style. SimShot Photography, UK." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Cursor isHovered={isHovered} />

      <Lightbox
        photos={lightbox?.photos}
        index={lightbox?.index}
        onClose={() => setLightbox(null)}
      />

      <Nav
        isMobile={isMobile}
        onHoverOn={handleHoverOn}
        onHoverOff={handleHoverOff}
      />

      {/* Hero */}
      <section style={{
        position:       'relative',
        width:          '100%',
        height:         '100svh',
        minHeight:      600,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        overflow:       'hidden',
      }}>
        {/* Background image + gradient overlay */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src="/images/Graduations/Simi-31.webp"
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
          <div style={{
            position:   'absolute',
            inset:      0,
            background: 'linear-gradient(to bottom, rgba(10,9,8,0.25) 0%, rgba(10,9,8,0.05) 35%, rgba(10,9,8,0.8) 100%)',
          }} />
        </div>

        {/* Text content */}
        <div style={{
          position:  'relative',
          zIndex:    2,
          textAlign: 'center',
          padding:   '0 1.5rem',
          width:     '100%',
        }}>
          <p style={{
            fontFamily:    'var(--sans)',
            fontWeight:    200,
            fontSize:      '0.72rem',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color:         'var(--gold)',
            marginBottom:  '1.5rem',
          }}>
            SimShot Photography
          </p>

          <h1 style={{
            fontFamily:   'var(--serif)',
            fontWeight:   300,
            lineHeight:   0.92,
            letterSpacing:'-0.02em',
            color:        'var(--cream)',
            fontSize:     'clamp(3.2rem, 11vw, 9rem)',
            marginBottom: '2rem',
          }}>
            Graduation<br />
            <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Photography</em>
          </h1>

          <p style={{
            fontFamily:    'var(--sans)',
            fontWeight:    200,
            fontSize:      'clamp(0.85rem, 2.5vw, 1rem)',
            letterSpacing: '0.15em',
            color:         'var(--cream)',
          }}>
            Years of dedication — captured forever
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll" style={{
          position:      'absolute',
          bottom:        '2rem',
          left:          '50%',
          transform:     'translateX(-50%)',
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          gap:           '0.7rem',
        }}>
          <span style={{
            fontFamily:    'var(--sans)',
            fontWeight:    200,
            fontSize:      '0.62rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color:         'var(--muted)',
          }}>
            Scroll
          </span>
          <div className="scroll-line" style={{
            width:      1,
            height:     56,
            background: 'linear-gradient(to bottom, var(--gold), transparent)',
          }} />
        </div>
      </section>

      {/* Testimonials */}
      <section id="gallery" style={{
        background: 'var(--black)',
        padding:    isMobile ? '4rem 1.5rem' : '7rem 6rem',
      }}>
        <p style={{
          fontFamily:    'var(--sans)',
          fontSize:      '0.65rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color:         'var(--gold)',
          textAlign:     'center',
          marginBottom:  '1rem',
        }}>
          Testimonials
        </p>
        <h2 style={{
          fontFamily:   'var(--serif)',
          fontWeight:   300,
          fontSize:     isMobile ? '2rem' : '3rem',
          color:        'var(--cream)',
          textAlign:    'center',
          marginBottom: '3rem',
        }}>
          Moments Worth{' '}
          <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Remembering</em>
        </h2>

        {/* Name tabs */}
        <div style={{
          display:        'flex',
          flexWrap:       'wrap',
          justifyContent: 'center',
          gap:            isMobile ? '0.75rem' : '1.5rem',
          marginBottom:   '4rem',
          maxWidth:       '1100px',
          margin:         '0 auto 4rem',
        }}>
          {GRADUATIONS_TESTIMONIALS.map((person, idx) => (
            <button
              key={person.name}
              onClick={() => setSelected(idx)}
              onMouseEnter={handleHoverOn}
              onMouseLeave={handleHoverOff}
              style={{
                fontFamily:     'var(--sans)',
                fontWeight:     300,
                fontSize:       '0.78rem',
                letterSpacing:  '0.2em',
                textTransform:  'uppercase',
                color:          selected === idx ? 'var(--gold)' : 'rgba(245,238,224,0.4)',
                background:     'none',
                border:         'none',
                borderBottom:   selected === idx ? '1px solid var(--gold)' : '1px solid transparent',
                paddingBottom:  '0.4rem',
                cursor:         'pointer',
                transition:     'color 0.3s, border-color 0.3s',
              }}
            >
              {person.name}
            </button>
          ))}
        </div>

        {/* Active testimonial */}
        {(() => {
          const person = GRADUATIONS_TESTIMONIALS[selected]
          return (
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
              {/* Quote block */}
              <div style={{
                borderLeft:   '2px solid rgba(201,169,110,0.4)',
                paddingLeft:  isMobile ? '1.25rem' : '2.5rem',
                marginBottom: isMobile ? '2.5rem' : '3rem',
                maxWidth:     '780px',
              }}>
                <p style={{
                  fontFamily:   'var(--serif)',
                  fontStyle:    'italic',
                  fontWeight:   300,
                  fontSize:     isMobile ? '1.05rem' : '1.3rem',
                  color:        'var(--cream)',
                  lineHeight:   1.8,
                  marginBottom: '1.25rem',
                }}>
                  &ldquo;{person.quote}&rdquo;
                </p>
                <p style={{
                  fontFamily:    'var(--sans)',
                  fontWeight:    300,
                  fontSize:      '0.72rem',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color:         'var(--gold)',
                }}>
                  — {person.name}
                </p>
              </div>

              {/* Photo grid */}
              <div style={{
                display:             'grid',
                gridTemplateColumns: isMobile
                  ? 'repeat(2, 1fr)'
                  : `repeat(${Math.min(person.photos.length, 4)}, 1fr)`,
                gap: '0.6rem',
              }}>
                {person.photos.map((src, i) => (
                  <div
                    key={i}
                    onClick={() => setLightbox({ photos: person.photos, index: i })}
                    onMouseEnter={handleHoverOn}
                    onMouseLeave={handleHoverOff}
                    style={{
                      aspectRatio: '3/4',
                      overflow:    'hidden',
                      cursor:      'pointer',
                    }}
                  >
                    <img
                      src={src}
                      alt={`${person.name} graduation photo ${i + 1}`}
                      style={{
                        width:      '100%',
                        height:     '100%',
                        objectFit:  'cover',
                        display:    'block',
                        transition: 'transform 0.5s ease',
                      }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                    />
                  </div>
                ))}
              </div>
            </div>
          )
        })()}
      </section>

      {/* Services */}
      <section id="services" style={{
        background: 'var(--black)',
        padding:    isMobile ? '4rem 1.5rem' : '7rem 4rem',
        textAlign:  'center',
      }}>
        <p style={{
          fontFamily:    'var(--sans)',
          fontSize:      '0.65rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color:         'var(--gold)',
          marginBottom:  '1rem',
        }}>
          Packages
        </p>

        <h2 style={{
          fontFamily:   'var(--serif)',
          fontWeight:   300,
          fontSize:     isMobile ? '2.5rem' : '4.5rem',
          letterSpacing:'-0.01em',
          color:        'var(--cream)',
          marginBottom: '4rem',
        }}>
          Our Services
        </h2>

        <div style={{
          display:             'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap:                 isMobile ? '3rem' : '2rem',
          maxWidth:            '1200px',
          margin:              '0 auto',
          alignItems:          'start',
        }}>
          {GRADUATION_SERVICES.map((pkg) => (
            <div key={pkg.name} style={{
              display:       'flex',
              flexDirection: 'column',
              alignItems:    'center',
              textAlign:     'center',
              padding:       isMobile ? '0' : '0 1rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <h3 style={{
                  fontFamily:    'var(--serif)',
                  fontWeight:    700,
                  fontSize:      isMobile ? '2rem' : '2.5rem',
                  color:         'var(--cream)',
                  letterSpacing: '-0.01em',
                  margin:        0,
                }}>
                  {pkg.name}
                </h3>
                {pkg.name === 'Prestige' && (
                  <span style={{
                    fontFamily:    'var(--sans)',
                    fontWeight:    300,
                    fontSize:      '0.6rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color:         'var(--black)',
                    background:    'var(--gold)',
                    padding:       '0.25rem 0.6rem',
                    whiteSpace:    'nowrap',
                    alignSelf:     'center',
                  }}>
                    Best Value
                  </span>
                )}
              </div>

              <p style={{
                fontFamily:   'var(--sans)',
                fontWeight:   300,
                fontSize:     '1rem',
                color:        'rgba(245,238,224,0.6)',
                lineHeight:   1.7,
                marginBottom: '2rem',
                maxWidth:     '300px',
              }}>
                {pkg.desc}
              </p>

              <div style={{
                width:        '40px',
                height:       '1px',
                background:   'rgba(201,169,110,0.4)',
                marginBottom: '2rem',
              }} />

              <ul style={{
                listStyle:     'none',
                padding:       0,
                margin:        '0 0 2.5rem',
                display:       'flex',
                flexDirection: 'column',
                gap:           '0.85rem',
                textAlign:     'left',
                width:         '100%',
                maxWidth:      '300px',
              }}>
                {pkg.features.map((feat, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--gold)', fontSize: '0.9rem', marginTop: '2px', flexShrink: 0 }}>★</span>
                    <span style={{ fontFamily: 'var(--sans)', fontWeight: 300, fontSize: '1rem', color: 'rgba(245,238,224,0.75)', lineHeight: 1.6 }}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <p style={{
                fontFamily:    'var(--serif)',
                fontWeight:    300,
                fontSize:      isMobile ? '2.5rem' : '3rem',
                color:         'var(--cream)',
                letterSpacing: '-0.01em',
              }}>
                {pkg.price}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section style={{
        background:  'var(--black)',
        padding:     isMobile ? '4rem 2rem' : '6rem 8rem',
        textAlign:   'center',
        borderTop:   '1px solid rgba(201,169,110,0.1)',
      }}>
        <h2 style={{
          fontFamily:   'var(--serif)',
          fontWeight:   300,
          fontSize:     isMobile ? '1.8rem' : '2.8rem',
          color:        'var(--cream)',
          marginBottom: '1.5rem',
        }}>
          Ready to celebrate?
        </h2>
        <p style={{
          fontFamily:    'var(--sans)',
          fontWeight:    300,
          fontSize:      '0.9rem',
          color:         'rgba(245,238,224,0.6)',
          marginBottom:  '2.5rem',
          letterSpacing: '0.05em',
        }}>
          Get in touch and let's plan your graduation session today.
        </p>
        <a
          href={BOOKING_URL}
          onMouseEnter={handleHoverOn}
          onMouseLeave={handleHoverOff}
          style={{
            fontFamily:     'var(--sans)',
            fontWeight:     300,
            fontSize:       '0.78rem',
            letterSpacing:  '0.2em',
            textTransform:  'uppercase',
            color:          'var(--gold)',
            border:         '1px solid rgba(201,169,110,0.5)',
            padding:        '0.9rem 2.5rem',
            background:     'none',
            textDecoration: 'none',
            display:        'inline-block',
            transition:     'all 0.3s',
          }}
        >
          Make a Booking
        </a>
      </section>

      <Footer
        isMobile={isMobile}
        onHoverOn={handleHoverOn}
        onHoverOff={handleHoverOff}
      />
    </>
  )
}
