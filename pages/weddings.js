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

const MOBILE_BREAKPOINT = 768

export default function Weddings() {
  const [isMobile,  setIsMobile]  = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [lightbox,  setLightbox]  = useState(null)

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
        <title>Weddings — SimShot Photography</title>
        <meta name="description" content="Award-winning wedding photography in the UK and worldwide. Timeless, cinematic, deeply personal." />
        <meta name="viewport"    content="width=device-width, initial-scale=1" />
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

      <main>
        <Hero />
        <About isMobile={isMobile} />
        <Gallery
          isMobile={isMobile}
          onLightbox={setLightbox}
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
