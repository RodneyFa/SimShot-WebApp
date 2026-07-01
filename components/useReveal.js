/**
 * useReveal.js
 * ─────────────────────────────────────────────────────────────
 * Custom hook that wires up the scroll-reveal IntersectionObserver.
 *
 * Usage:
 *   Call useReveal() once inside any component that contains
 *   elements with the className "reveal". The observer will
 *   add "is-visible" when those elements enter the viewport,
 *   triggering the CSS transition defined in globals.css.
 *
 * Options:
 *   threshold  — how much of the element must be visible (0–1)
 *   rootMargin — shrinks the effective viewport (fires slightly early)
 * ─────────────────────────────────────────────────────────────
 */

import { useEffect } from 'react'

export default function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'))

    const reveal = (el) => el.classList.add('is-visible')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal(entry.target)
        })
      },
      { threshold: 0.05 }
    )

    elements.forEach((el) => observer.observe(el))

    // Fallback: force all elements visible after 2s in case observer doesn't fire on mobile
    const fallback = setTimeout(() => elements.forEach(reveal), 2000)

    return () => {
      observer.disconnect()
      clearTimeout(fallback)
    }
  }, [])
}
