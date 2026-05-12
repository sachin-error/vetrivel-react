import { Link } from 'react-router-dom'
import { siteInfo, footerLinks } from '../data/siteData'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer-wrap">
      {/* ── Top ───────────────────────────────────────────────────────────── */}
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">

            {/* Column 1: Logo + About */}
            <div className="footer-col footer-col-about">
              <div className="footer-logo">
                <Link to="/">
                  <img src="/images/logo-footer.webp" alt="Vetrivel Developers" />
                </Link>
              </div>
              <p className="footer-about-text">
                <strong>Vetrivel Developers</strong> — we help you find the perfect property quickly and easily.
                From buying and selling to renting, our real estate services offer trusted guidance,
                verified listings, and the best deals. Your dream property starts here. 🏡✨
              </p>
            </div>

            {/* Column 2: Contact Us */}
            <div className="footer-col footer-col-contact">
              <h4 className="footer-col-title">Contact Us</h4>
              <div className="footer-contact-list">
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  </span>
                  <p>{siteInfo.address1}<br />{siteInfo.address2}</p>
                </div>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 015.13 12.7a19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </span>
                  <a href={`tel:${siteInfo.phone}`}>{siteInfo.phone}</a>
                </div>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
                </div>
              </div>
            </div>

            {/* Column 3: Useful Links */}
            <div className="footer-col footer-col-links">
              <h4 className="footer-col-title">Useful Links</h4>
              <ul className="footer-nav-list">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="footer-nav-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Map */}
            <div className="footer-col footer-col-map">
              <h4 className="footer-col-title">Get Direction</h4>
              <div className="footer-map-wrap">
                <iframe
                  src={siteInfo.mapEmbed}
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '6px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vetrivel Developers Location"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Bottom ────────────────────────────────────────────────────────── */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copyright">
              © {currentYear} Vetrivel Developers – All rights reserved
            </p>
            <div className="footer-socials">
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
    </footer>
  )
}
