import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { siteInfo, navLinks } from '../data/siteData'
import SellPopup from './SellPopup'
import './Navbar.css'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = (mobileOpen || accountOpen) ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen, accountOpen])

  return (
    <>
      {/* ── Desktop Header ─────────────────────────────────────────────────── */}
      <header className="header-main-wrap">
        {/* Top Bar */}
        <div className="header-top">
          <div className="container">
            <div className="header-top-inner">
              {/* Logo */}
              <div className="header-logo">
                <Link to="/">
                  <img src="/images/logo.jpeg" alt="Vetrivel Developers" height="70" />
                </Link>
              </div>

              {/* Contact Info */}
              <div className="header-contacts">
                <div className="header-contact-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <a href={`tel:${siteInfo.phone}`}>{siteInfo.phone}</a>
                    <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
                  </div>
                </div>
                <div className="header-contact-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <span>{siteInfo.address1}</span>
                    <span>{siteInfo.address2}</span>
                  </div>
                </div>
                <div className="header-contact-item">
                  <span className="contact-icon">🕐</span>
                  <div>
                    <span>{siteInfo.hours1}</span>
                    <span>{siteInfo.hours2}</span>
                  </div>
                </div>
                {/* Social Icons */}
                <div className="header-socials">
                  <a href={siteInfo.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                  </a>
                  <a href={siteInfo.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
                  </a>
                  <a href={siteInfo.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#004274"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Nav */}
        <div className={`header-bottom${sticky ? ' sticky' : ''}`}>
          <div className="container">
            <div className="header-bottom-inner">
              <nav className="main-nav" role="navigation" aria-label="Main Navigation">
                <ul className="nav-list">
                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <NavLink
                        to={link.path}
                        className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                        end={link.path === '/'}
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <button
                className="btn btn-create-listing"
                onClick={() => setShowPopup(true)}
              >
                Sell Your Property
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile Header ───────────────────────────────────────────────── */}
        <div className="header-mobile">
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span /><span /><span />
          </button>
          <div className="mobile-logo">
            <Link to="/"><img src="/images/logo.jpeg" alt="Vetrivel Developers" height="50" /></Link>
          </div>
          <button
            className="mobile-account-btn"
            onClick={() => setAccountOpen(true)}
            aria-label="Account"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </button>
        </div>
      </header>

      {/* ── Mobile Menu Drawer ───────────────────────────────────────────────*/}
      {mobileOpen && (
        <div className="mobile-overlay" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <span className="drawer-title">Menu</span>
              <button className="drawer-close" onClick={() => setMobileOpen(false)}>✕</button>
            </div>
            <ul className="mobile-nav-list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                    onClick={() => setMobileOpen(false)}
                    end={link.path === '/'}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ── Mobile Account Drawer ────────────────────────────────────────────*/}
      {accountOpen && (
        <div className="mobile-overlay" onClick={() => setAccountOpen(false)}>
          <div className="mobile-drawer mobile-drawer-right" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <span className="drawer-title">Account</span>
              <button className="drawer-close" onClick={() => setAccountOpen(false)}>✕</button>
            </div>
            <div className="drawer-body">
              <button
                className="btn btn-create-listing w-100"
                onClick={() => { setAccountOpen(false); setShowPopup(true) }}
              >
                Sell Your Property
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopup && <SellPopup onClose={() => setShowPopup(false)} />}
    </>
  )
}
