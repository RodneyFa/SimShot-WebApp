import Head   from 'next/head'
import { useEffect, useState } from 'react'
import Nav    from '../components/Nav'
import Footer from '../components/Footer'
import Cursor from '../components/Cursor'
import { FOOTER } from '../data/content'

const MOBILE_BREAKPOINT = 768

export default function Home() {
  const [isMobile,  setIsMobile]  = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const handleHoverOn  = () => setIsHovered(true)
  const handleHoverOff = () => setIsHovered(false)

  const ctaStyle = (ghost = false) => ({
    fontFamily:     'var(--sans)',
    fontWeight:     300,
    fontSize:       '0.78rem',
    letterSpacing:  '0.2em',
    textTransform:  'uppercase',
    color:          ghost ? 'rgba(245,238,224,0.7)' : 'var(--black)',
    background:     ghost ? 'none' : 'var(--gold)',
    border:         ghost ? '1px solid rgba(245,238,224,0.3)' : 'none',
    padding:        '0.9rem 2.5rem',
    textDecoration: 'none',
    display:        'inline-block',
    transition:     'all 0.3s',
    cursor:         'pointer',
  })

  return (
    <>
      <Head>
        <title>SimShot Photography — Wedding & Graduation Photography</title>
        <meta name="description" content="SimShot Photography — capturing weddings and graduations with a timeless, cinematic touch. Based in the UK." />
        <meta name="viewport"    content="width=device-width, initial-scale=1" />
      </Head>

      <Cursor isHovered={isHovered} />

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
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src="/images/K-K-7.webp"
            alt=""
            aria-hidden="true"
            className="hero-bg-img"
            style={{
              width:          '100%',
              height:         '100%',
              objectFit:      'cover',
              objectPosition: 'center 20%',
              opacity:        0.55,
            }}
          />
          <div style={{
            position:   'absolute',
            inset:      0,
            background: 'linear-gradient(to bottom, rgba(10,9,8,0.3) 0%, rgba(10,9,8,0.05) 40%, rgba(10,9,8,0.85) 100%)',
          }} />
        </div>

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
            fontFamily:    'var(--serif)',
            fontWeight:    300,
            lineHeight:    0.92,
            letterSpacing: '-0.02em',
            color:         'var(--cream)',
            fontSize:      'clamp(3.2rem, 11vw, 9rem)',
            marginBottom:  '2rem',
          }}>
            Every<br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>Milestone,</em><br />
            Captured
          </h1>

          <p style={{
            fontFamily:    'var(--sans)',
            fontWeight:    200,
            fontSize:      'clamp(0.85rem, 2.5vw, 1rem)',
            letterSpacing: '0.15em',
            color:         'var(--cream)',
            marginBottom:  '3rem',
          }}>
            Wedding &amp; Graduation Photography
          </p>

          <div style={{
            display:        'flex',
            gap:            '1rem',
            justifyContent: 'center',
            flexWrap:       'wrap',
          }}>
            <a
              href="/weddings"
              onMouseEnter={handleHoverOn}
              onMouseLeave={handleHoverOff}
              style={ctaStyle(false)}
            >
              View Weddings
            </a>
            <a
              href="/graduations"
              onMouseEnter={handleHoverOn}
              onMouseLeave={handleHoverOff}
              style={ctaStyle(true)}
            >
              View Graduations
            </a>
          </div>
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

      {/* Weddings preview */}
      <section style={{
        display:             'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        minHeight:           isMobile ? 'auto' : '80vh',
        background:          'var(--black)',
      }}>
        {/* Image */}
        <div style={{
          position:   'relative',
          overflow:   'hidden',
          minHeight:  isMobile ? 320 : 'auto',
          order:      0,
        }}>
          <img
            src="/images/K-K-2.webp"
            alt="Wedding photography"
            style={{
              width:      '100%',
              height:     '100%',
              objectFit:  'cover',
              display:    'block',
            }}
          />
          <div style={{
            position:   'absolute',
            inset:      0,
            background: isMobile
              ? 'linear-gradient(to bottom, transparent 60%, rgba(10,9,8,0.6) 100%)'
              : 'linear-gradient(to right, transparent 70%, rgba(10,9,8,0.4) 100%)',
          }} />
        </div>

        {/* Text */}
        <div style={{
          display:        'flex',
          flexDirection:  'column',
          justifyContent: 'center',
          padding:        isMobile ? '3rem 2rem' : '5rem 5rem',
          background:     'var(--dark)',
        }}>
          <p style={{
            fontFamily:    'var(--sans)',
            fontSize:      '0.65rem',
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color:         'var(--gold)',
            marginBottom:  '1rem',
          }}>
            Wedding Photography
          </p>

          <h2 style={{
            fontFamily:   'var(--serif)',
            fontWeight:   300,
            fontSize:     isMobile ? '2.2rem' : '3.2rem',
            lineHeight:   1.1,
            color:        'var(--cream)',
            marginBottom: '1.5rem',
          }}>
            Timeless &amp; <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Editorial</em>
          </h2>

          <p style={{
            fontFamily:   'var(--sans)',
            fontWeight:   300,
            fontSize:     '0.95rem',
            color:        'rgba(245,238,224,0.6)',
            lineHeight:   1.8,
            marginBottom: '2.5rem',
            maxWidth:     '440px',
          }}>
            From intimate ceremonies to grand celebrations, we capture every glance, every smile, and every unrepeatable moment with a cinematic touch.
          </p>

          <a
            href="/weddings"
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
              alignSelf:      'flex-start',
            }}
          >
            Explore Weddings
          </a>
        </div>
      </section>

      {/* Graduations preview */}
      <section style={{
        display:             'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        minHeight:           isMobile ? 'auto' : '80vh',
        background:          'var(--black)',
      }}>
        {/* Text */}
        <div style={{
          display:        'flex',
          flexDirection:  'column',
          justifyContent: 'center',
          padding:        isMobile ? '3rem 2rem' : '5rem 80px 5rem 12rem',
          background:     'var(--dark)',
        }}>
          <div className="Grads" style={{ display: 'flex', flexDirection: 'column', alignItems: 'end' }}>
            <p style={{
              fontFamily:    'var(--sans)',
              fontSize:      '0.65rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color:         'var(--gold)',
              marginBottom:  '1rem',
            }}>
              Graduation Photography
            </p>

            <h2 style={{
              fontFamily:   'var(--serif)',
              fontWeight:   300,
              fontSize:     isMobile ? '2.2rem' : '3.2rem',
              lineHeight:   1.1,
              color:        'var(--cream)',
              marginBottom: '1.5rem',
            }}>
              Years of Work, <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Celebrated</em>
            </h2>

            <p style={{
              fontFamily:   'var(--sans)',
              fontWeight:   300,
              fontSize:     '0.95rem',
              color:        'rgba(245,238,224,0.6)',
              lineHeight:   1.8,
              marginBottom: '2.5rem',
              maxWidth:     '440px',
            }}>
              Your degree is just the beginning. Let us document the pride, the joy, and the milestone with portraits that will stand the test of time.
            </p>

            <a
              href="/graduations"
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
              Explore Graduations
            </a>
          </div>
        </div>

        {/* Image */}
        <div style={{
          position:  'relative',
          overflow:  'hidden',
          minHeight: isMobile ? 320 : 'auto',
        }}>
          <img
            src="/images/Graduations/Simi-31.webp"
            alt="Graduation photography"
            style={{
              width:     '100%',
              height:    '100%',
              objectFit: 'cover',
              display:   'block',
            }}
          />
          <div style={{
            position:   'absolute',
            inset:      0,
            background: isMobile
              ? 'linear-gradient(to bottom, transparent 60%, rgba(10,9,8,0.6) 100%)'
              : 'linear-gradient(to left, transparent 70%, rgba(10,9,8,0.4) 100%)',
          }} />
        </div>
      </section>

      <Footer
        isMobile={isMobile}
        onHoverOn={handleHoverOn}
        onHoverOff={handleHoverOff}
      />
    </>
  )
}
