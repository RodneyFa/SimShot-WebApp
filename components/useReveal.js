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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      {
        threshold:  0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    // Observe every .reveal element currently in the DOM
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
