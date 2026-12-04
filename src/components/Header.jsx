import { useEffect, useState } from 'react'
import { nav, profile } from '../data.js'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <a className="nav__mark" href="#top">
          {profile.short}
        </a>
        <nav className="nav__links" aria-label="Hoofdnavigatie">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav__cta" href="#contact">
          Contact
        </a>
        <button
          className={`nav__toggle ${menuOpen ? 'nav__toggle--open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? 'Menu sluiten' : 'Menu openen'}</span>
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
        </button>
      </header>

      {menuOpen && (
        <div className="drawer" id="mobile-menu">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="btn btn--solid" href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>
      )}
    </>
  )
}
