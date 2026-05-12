import { useState } from 'react'
import { siteInfo } from '../data/siteData'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Contact Enquiry:\nName: ${form.firstName} ${form.lastName}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`
    window.open(`https://wa.me/${siteInfo.whatsappOwner}?text=${encodeURIComponent(msg)}`, '_blank')
    setStatus('success')
    setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' })
    setTimeout(() => setStatus(''), 5000)
  }

  return (
    <main className="contact-page">
      <div className="page-banner">
        <div className="container">
          <h1 className="page-banner-title">Contact Us</h1>
          <p className="page-banner-subtitle">We'd love to hear from you</p>
        </div>
      </div>

      <div className="container contact-container">
        {/* Left: Form */}
        <div className="contact-left">
          <h2 className="contact-heading">Send Us a Message</h2>
          {status === 'success' && (
            <div className="contact-success">✓ Message sent via WhatsApp successfully!</div>
          )}
          <form className="contact-form-wrap" onSubmit={handleSubmit}>
            <div className="contact-row">
              <div className="contact-field">
                <label>First Name *</label>
                <input type="text" name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" className="contact-input" required />
              </div>
              <div className="contact-field">
                <label>Last Name *</label>
                <input type="text" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" className="contact-input" required />
              </div>
            </div>
            <div className="contact-row">
              <div className="contact-field">
                <label>Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="contact-input" required />
              </div>
              <div className="contact-field">
                <label>Phone</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXXXXXXX" className="contact-input" />
              </div>
            </div>
            <div className="contact-field">
              <label>Message *</label>
              <textarea name="message" value={form.message} onChange={handleChange} placeholder="How can we help you?" rows={5} className="contact-input contact-textarea" required />
            </div>
            <button type="submit" className="btn btn-primary contact-submit">Send via WhatsApp 💬</button>
          </form>
        </div>

        {/* Right: Info + Map */}
        <div className="contact-right">
          <h2 className="contact-heading">Find Us</h2>
          <div className="contact-info-list">
            {[
              { icon: '📍', label: 'Address', value: `${siteInfo.address1} ${siteInfo.address2}` },
              { icon: '📞', label: 'Phone', value: siteInfo.phone, href: `tel:${siteInfo.phone}` },
              { icon: '✉️', label: 'Email', value: siteInfo.email, href: `mailto:${siteInfo.email}` },
              { icon: '🕐', label: 'Hours', value: `${siteInfo.hours1} — ${siteInfo.hours2}` },
            ].map((item) => (
              <div key={item.label} className="contact-info-row">
                <span className="contact-info-icon">{item.icon}</span>
                <div>
                  <strong>{item.label}</strong>
                  {item.href
                    ? <a href={item.href}>{item.value}</a>
                    : <span>{item.value}</span>}
                </div>
              </div>
            ))}
          </div>
          <div className="contact-map">
            <iframe
              src={siteInfo.mapEmbed}
              width="100%" height="260"
              style={{ border: 0, borderRadius: '8px' }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vetrivel Location"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
