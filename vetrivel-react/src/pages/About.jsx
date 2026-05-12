import { Link } from 'react-router-dom'
import { siteInfo } from '../data/siteData'
import './About.css'

export default function About() {
  return (
    <main className="about-page">
      {/* Banner */}
      <div className="page-banner">
        <div className="container">
          <h1 className="page-banner-title">About Us</h1>
          <p className="page-banner-subtitle">Learn more about Vetrivel Developers</p>
        </div>
      </div>

      <div className="container about-container">
        {/* Company Overview */}
        <div className="about-section about-intro">
          <div className="about-text">
            <h2 className="about-heading">Welcome to Vetrivel Developers</h2>
            <p>
              At Vetri Vel Developers, we help you find the right property with trust and transparency.
              Based in Nagercoil, we offer DTCP-approved plots, ready homes, and investment properties
              across Kanyakumari, ensuring safe and valuable real estate solutions.
            </p>
            <p>
              Our team of experienced professionals is dedicated to making your property buying, selling,
              or renting journey smooth, stress-free, and rewarding. We believe every client deserves
              personalized attention and honest guidance.
            </p>
            <div className="about-cta">
              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
              <Link to="/properties" className="btn btn-outlined">View Properties</Link>
            </div>
          </div>
          <div className="about-image">
            <img src="/images/cat-house.jpg" alt="Vetrivel Developers" />
          </div>
        </div>

        {/* Values */}
        <div className="about-values">
          <h2 className="about-heading text-center">Our Core Values</h2>
          <div className="values-grid">
            {[
              { icon: '🏆', title: 'Trust & Transparency', desc: 'We operate with complete honesty and keep our clients informed at every step.' },
              { icon: '✅', title: 'Verified Listings', desc: 'Every property is thoroughly verified for accuracy and legal compliance.' },
              { icon: '🤝', title: 'Client First', desc: 'Your needs and satisfaction are our highest priority, always.' },
              { icon: '📍', title: 'Local Expertise', desc: 'Deep knowledge of Nagercoil and Kanyakumari real estate markets.' },
            ].map((v) => (
              <div key={v.title} className="value-card">
                <span className="value-icon">{v.icon}</span>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="about-contact-info">
          <h2 className="about-heading">Get In Touch</h2>
          <div className="about-contact-grid">
            <div className="about-contact-item">
              <span className="about-contact-icon">📞</span>
              <div>
                <strong>Phone</strong>
                <a href={`tel:${siteInfo.phone}`}>{siteInfo.phone}</a>
              </div>
            </div>
            <div className="about-contact-item">
              <span className="about-contact-icon">✉️</span>
              <div>
                <strong>Email</strong>
                <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
              </div>
            </div>
            <div className="about-contact-item">
              <span className="about-contact-icon">📍</span>
              <div>
                <strong>Address</strong>
                <span>{siteInfo.address1} {siteInfo.address2}</span>
              </div>
            </div>
            <div className="about-contact-item">
              <span className="about-contact-icon">🕐</span>
              <div>
                <strong>Hours</strong>
                <span>{siteInfo.hours1} — {siteInfo.hours2}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
