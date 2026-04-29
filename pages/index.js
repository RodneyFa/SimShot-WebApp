/**
 * index.js — Home Page
 * ─────────────────────────────────────────────────────────────
 * Root page component. Responsible for:
 *  1. Detecting screen size (mobile breakpoint: 768px)
 *  2. Managing shared UI state (lightbox, cursor hover)
 *  3. Rendering all page sections in order
 *
 * All content (text, images, prices) lives in data/content.js.
 * All styles live in styles/globals.css.
 * Each section is its own self-contained component.
 *
 * Component tree:
 *   index
 *   ├── Cursor          (desktop animated cursor)
 *   ├── Lightbox        (full-screen image overlay)
 *   ├── Nav             (fixed header + mobile menu)
 *   ├── Hero            (full-viewport opening section)
 *   ├── About           (photographer intro + portraits)
 *   ├── Gallery         (masonry photo grid)
 *   ├── Services        (pricing packages)
 *   ├── Quote           (client testimonial)
 *   ├── Contact         (enquiry form)
 *   └── Footer
 * ─────────────────────────────────────────────────────────────
 */

import Head      from 'next/head'
import { useEffect, useState } from 'react'

import Cursor    from '../components/Cursor'
import Lightbox  from '../components/Lightbox'
import Nav       from '../components/Nav'
import Hero      from '../components/Hero'
import About     from '../components/About'
import Gallery   from '../components/Gallery'
import Services  from '../components/Services'
import Quote     from '../components/Quote'
import Contact   from '../components/Contact'
import Footer    from '../components/Footer'

// Mobile breakpoint — matches Tailwind's md: (768px)
const MOBILE_BREAKPOINT = 768

export default function Home() {
  const [isMobile,  setIsMobile]  = useState(false)
  const [isHovered, setIsHovered] = useState(false)   // cursor ring state
  const [lightbox,  setLightbox]  = useState(null)    // src of lightbox image, or null

  // Detect and track viewport width
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // Shared cursor hover handlers — passed to interactive child components
  const handleHoverOn  = () => setIsHovered(true)
  const handleHoverOff = () => setIsHovered(false)

  return (
    <>
      <Head>
        <title>SimShot Photography — Timeless Wedding Photography</title>
        <meta name="description" content="Award-winning wedding and portrait photography in the UK and worldwide." />
        <meta name="viewport"    content="width=device-width, initial-scale=1" />
      </Head>

      {/* Custom animated cursor — only renders on desktop (CSS hides on touch) */}
      <Cursor isHovered={isHovered} />

      {/* Full-screen image lightbox — null when closed */}
      <Lightbox
        src={lightbox}
        onClose={() => setLightbox(null)}
      />

      {/* Fixed navigation */}
      <Nav
        isMobile={isMobile}
        onHoverOn={handleHoverOn}
        onHoverOff={handleHoverOff}
      />

      {/* Page sections — in visual order */}
      <main>
        <Hero />

        <About isMobile={isMobile} />

        <Gallery
          isMobile={isMobile}
          onLightbox={(src) => setLightbox(src)}
          onHoverOn={handleHoverOn}
          onHoverOff={handleHoverOff}
        />

        <Services
          isMobile={isMobile}
          onHoverOn={handleHoverOn}
          onHoverOff={handleHoverOff}
        />

        <Quote isMobile={isMobile} />

        <Contact
          isMobile={isMobile}
          onHoverOn={handleHoverOn}
          onHoverOff={handleHoverOff}
        />
      </main>

      <Footer
        isMobile={isMobile}
        onHoverOn={handleHoverOn}
        onHoverOff={handleHoverOff}
      />
    </>
  )
}
