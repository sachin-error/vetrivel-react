import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { properties, siteInfo } from '../data/siteData'
import './PropertyDetail.css'

export default function PropertyDetail() {
  const { slug } = useParams()
  const property = properties.find((p) => p.href.includes(slug)) || properties[0]
  const [liked, setLiked] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: `I'm interested in "${property.title}". Please contact me.` })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleEnquiry = (e) => {
    e.preventDefault()
    const msg = `Property Enquiry:\nProperty: ${property.title}\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`
    window.open(`https://wa.me/${siteInfo.whatsappOwner}?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const allImages = Array(4).fill(property.image)

  return (
    <main className="detail-page">
      {/* Breadcrumb */}
      <div className="detail-breadcrumb">
        <div className="container">
          <Link to="/">Home</Link>
          <span> / </span>
          <Link to="/properties">Properties</Link>
          <span> / </span>
          <span>{property.title}</span>
        </div>
      </div>

      <div className="container detail-container">
        {/* ── Left column ─────────────────────────────────────── */}
        <div className="detail-main">
          {/* Gallery */}
          <div className="detail-gallery">
            <div className="detail-gallery-main">
              <img src={property.image} alt={property.title} />
            </div>
            <div className="detail-gallery-thumbs">
              {allImages.map((img, i) => (
                <div key={i} className="detail-thumb">
                  <img src={img} alt={`${property.title} ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Title bar */}
          <div className="detail-title-bar">
            <div>
              <h1 className="detail-title">{property.title}</h1>
              <div className="detail-labels">
                {property.featured && <span className="label label-featured">Featured</span>}
                <span className={`label label-${property.statusClass}`}>{property.status}</span>
              </div>
            </div>
            <div className="detail-price-wrap">
              <span className="detail-price">{property.price}</span>
              {property.pricePostfix && <span className="detail-price-postfix">{property.pricePostfix}</span>}
              <button
                className={`detail-fav-btn${liked ? ' liked' : ''}`}
                onClick={() => setLiked((p) => !p)}
                aria-label="Add to favourites"
              >
                {liked ? '❤️' : '🤍'} {liked ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>

          {/* Overview */}
          <div className="detail-section">
            <h2 className="detail-section-title">Property Overview</h2>
            <div className="detail-overview-grid">
              {[
                { label: 'Property Type', value: property.type },
                { label: 'Bedrooms', value: property.beds },
                { label: 'Bathrooms', value: property.baths },
                { label: 'Area', value: `${property.area} Sq Ft` },
                { label: 'Status', value: property.status },
                { label: 'Price', value: property.price + (property.pricePostfix || '') },
              ].map((row) => (
                <div key={row.label} className="detail-overview-row">
                  <span className="detail-overview-label">{row.label}</span>
                  <span className="detail-overview-value">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="detail-section">
            <h2 className="detail-section-title">Description</h2>
            <p className="detail-description">
              This stunning {property.type.toLowerCase()} offers the perfect blend of modern design and
              comfortable living. Located in a prime area, it features {property.beds} well-appointed
              bedrooms and {property.baths} modern bathrooms across {property.area} square feet of
              beautifully designed living space. Ideal for families looking for comfort and convenience
              in Kanyakumari district.
            </p>
          </div>

          {/* Features */}
          <div className="detail-section">
            <h2 className="detail-section-title">Property Features</h2>
            <div className="detail-features-grid">
              {['Air Conditioning', 'Car Parking', 'Garden', 'Security', 'Water Supply', 'Power Backup',
                'Gym', 'Swimming Pool', 'DTCP Approved', 'Vastu Compliant'].map((f) => (
                <div key={f} className="detail-feature-item">
                  <span className="detail-feature-check">✓</span> {f}
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="detail-section">
            <h2 className="detail-section-title">Location</h2>
            <div className="detail-map">
              <iframe
                src={siteInfo.mapEmbed}
                width="100%" height="300"
                style={{ border: 0, borderRadius: '6px' }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Property Location"
              />
            </div>
          </div>
        </div>

        {/* ── Right Sidebar ────────────────────────────────────── */}
        <aside className="detail-sidebar">
          {/* Enquiry Form */}
          <div className="detail-enquiry-card">
            <h3 className="detail-sidebar-title">Request Information</h3>
            {sent && <div className="enquiry-success">✓ Sent via WhatsApp!</div>}
            <form onSubmit={handleEnquiry} className="detail-enquiry-form">
              <input type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="Your Name" className="detail-enquiry-input" required />
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="Your Email" className="detail-enquiry-input" required />
              <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                placeholder="Your Phone" className="detail-enquiry-input" />
              <textarea name="message" value={form.message} onChange={handleChange}
                rows={4} className="detail-enquiry-input detail-enquiry-textarea" required />
              <button type="submit" className="btn btn-primary detail-enquiry-submit">
                💬 Send via WhatsApp
              </button>
            </form>
          </div>

          {/* Similar Properties */}
          <div className="detail-similar-card">
            <h3 className="detail-sidebar-title">Similar Properties</h3>
            {properties.filter((p) => p.id !== property.id).slice(0, 3).map((p) => (
              <Link to={p.href} key={p.id} className="detail-similar-item">
                <img src={p.image} alt={p.title} className="detail-similar-img" />
                <div className="detail-similar-info">
                  <span className="detail-similar-title">{p.title}</span>
                  <span className="detail-similar-price">{p.price}{p.pricePostfix}</span>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </main>
  )
}
