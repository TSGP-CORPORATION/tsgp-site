import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import { routes, contactPath } from '../../routes'
import './NavBar.css'

// Must match the collapse breakpoint in NavBar.css
const DESKTOP_QUERY = '(min-width: 1281px)'

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { language, setLanguage, languages, t } = useLanguage()
  const { pathname } = useLocation()

  const closeMenu = () => setIsMenuOpen(false)

  // Close the menu when the page changes (including the browser's back button)
  useEffect(() => {
    closeMenu()
  }, [pathname])

  // Close the menu when the screen becomes wide enough for the full bar
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const handleChange = (event) => {
      if (event.matches) closeMenu()
    }

    desktop.addEventListener('change', handleChange)
    return () => desktop.removeEventListener('change', handleChange)
  }, [])

  // Prevent the page from scrolling behind the open menu
  useEffect(() => {
    document.documentElement.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <>
      <header className="nav-bar">
        <Link to="/" className="logo-container" aria-label={t.nav.links.home} onClick={closeMenu}>
          <img src="/53c0d178-b698-4c51-bc93-229132f6fc51 - Modifié.png" alt="" />
        </Link>

        <button
          type="button"
          className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={t.nav.menuLabel}
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-bar-right ${isMenuOpen ? 'active' : ''}`}>
          <nav className="menus">
            {routes.map(({ path, key }) => (
              <NavLink key={key} to={path} end={path === '/'} onClick={closeMenu}>
                {t.nav.links[key]}
              </NavLink>
            ))}
          </nav>

          <div className="language-switcher" role="group" aria-label={t.nav.languageLabel}>
            {Object.keys(languages).map((lang) => (
              <button
                key={lang}
                className={`language-button ${language === lang ? 'active' : ''}`}
                type="button"
                onClick={() => setLanguage(lang)}
                aria-pressed={language === lang}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          <Link to={contactPath} className="get-quote-btn" onClick={closeMenu}>
            <span>{t.nav.quote}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </header>

      <div className={`nav-overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
    </>
  )
}

export default NavBar