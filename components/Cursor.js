/**
 * Cursor.js
 * ─────────────────────────────────────────────────────────────
 * Custom animated cursor — desktop only (hidden on touch devices
 * via CSS `pointer: fine` media query in globals.css).
 *
 * Renders two elements:
 *  • cursor-dot  — follows the mouse instantly
 *  • cursor-ring — lags behind using a requestAnimationFrame lerp
 *
 * Props:
 *  • isHovered (bool) — enlarges the ring when over interactive elements
 * ─────────────────────────────────────────────────────────────
 */

import { useEffect, useRef, useState } from 'react'

export default function Cursor({ isHovered }) {
  const [dot, setDot]   = useState({ x: 0, y: 0 })
  const [ring, setRing] = useState({ x: 0, y: 0 })

  // Refs hold mutable values without triggering re-renders
  const ringPos  = useRef({ x: 0, y: 0 })
  const mousePos = useRef({ x: 0, y: 0 })
  const rafId    = useRef()

  useEffect(() => {
    // Update dot position immediately on mouse move
    const handleMouse = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      setDot({ x: e.clientX, y: e.clientY })
    }

    // Lerp the ring toward the mouse at 12% per frame (~60fps smoothing)
    const animate = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12
      setRing({ x: ringPos.current.x, y: ringPos.current.y })
      rafId.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouse)
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouse)
      cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <>
      <div className="cursor-dot"  style={{ left: dot.x,  top: dot.y  }} />
      <div className={`cursor-ring ${isHovered ? 'is-hovered' : ''}`}
           style={{ left: ring.x, top: ring.y }} />
    </>
  )
}
