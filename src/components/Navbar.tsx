import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/services', label: t('nav.services') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ]

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <nav className="bg-navy-950 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0" onClick={() => setMenuOpen(false)}>
            <div className="w-9 h-9 bg-gold-500 rounded-sm flex items-center justify-center">
              <span className="text-navy-950 font-serif font-bold text-lg leading-none">L</span>
            </div>
            <span className="font-serif text-xl font-bold tracking-wide">
              Lex<span className="text-gold-400">Book</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive(link.to)
                    ? 'text-gold-400 bg-navy-800'
                    : 'text-navy-200 hover:text-white hover:bg-navy-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side: language switcher + CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language switcher */}
            <div className="flex items-center bg-navy-800 rounded-md overflow-hidden border border-navy-700">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                  language === 'en'
                    ? 'bg-gold-500 text-navy-950'
                    : 'text-navy-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('fr')}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                  language === 'fr'
                    ? 'bg-gold-500 text-navy-950'
                    : 'text-navy-300 hover:text-white'
                }`}
              >
                FR
              </button>
            </div>

            <Link to="/booking" className="btn-primary text-sm py-2 px-4">
              {t('nav.booking')}
            </Link>
          </div>

          {/* Mobile: language + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <div className="flex items-center bg-navy-800 rounded-md overflow-hidden border border-navy-700">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 text-xs font-semibold transition-colors ${
                  language === 'en' ? 'bg-gold-500 text-navy-950' : 'text-navy-300'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('fr')}
                className={`px-2.5 py-1 text-xs font-semibold transition-colors ${
                  language === 'fr' ? 'bg-gold-500 text-navy-950' : 'text-navy-300'
                }`}
              >
                FR
              </button>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-navy-200 hover:text-white p-2 rounded-md"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-navy-900 border-t border-navy-800">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-gold-400 bg-navy-800'
                    : 'text-navy-200 hover:text-white hover:bg-navy-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                to="/booking"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full text-sm"
              >
                {t('nav.booking')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
