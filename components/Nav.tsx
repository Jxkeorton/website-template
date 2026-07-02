'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

function smoothScrollToTop() {
  const start = window.scrollY
  if (start === 0) return

  const duration = Math.min(900, Math.max(400, start * 0.4))
  let startTime: number | null = null

  function step(timestamp: number) {
    if (!startTime) startTime = timestamp
    const elapsed = timestamp - startTime
    const progress = Math.min(elapsed / duration, 1)
    const ease = easeOutExpo(progress)

    window.scrollTo(0, start * (1 - ease))

    if (progress < 1) requestAnimationFrame(step)
  }

  requestAnimationFrame(step)
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 10)
      setShowTop(y > 400)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogoClick = useCallback((e: React.MouseEvent) => {
    if (window.scrollY === 0) return
    e.preventDefault()
    smoothScrollToTop()
  }, [])

  const navLinks = [
    { label: '[NAV_LINK_1]', href: '#section-1' },
    { label: '[NAV_LINK_2]', href: '#section-2' },
    { label: '[NAV_LINK_3]', href: '#section-3' },
  ]

  return (
    <>
      <header data-scrolled={scrolled}>
        <div>
          <Link href="/" onClick={handleLogoClick}>
            {/* Logo */}
          </Link>

          <nav>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div>
            <a href="#contact">[CTA_LABEL]</a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div data-open={menuOpen}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            [CTA_LABEL]
          </a>
        </div>
      </header>

      {/* Back to top — fixed bottom-left. Shows after 400px scroll. */}
      <button
        onClick={smoothScrollToTop}
        aria-label="Back to top"
        data-visible={showTop}
        className="fixed bottom-6 left-6 z-40"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  )
}
