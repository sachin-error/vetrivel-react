import { useState } from 'react'
import { Link } from 'react-router-dom'
import './PropertyCard.css'

export default function PropertyCard({ property }) {
  const [liked, setLiked] = useState(false)
  const { title, type, status, statusClass, beds, baths, area, price, pricePostfix, image, featured, href } = property

  return (
    <div className="property-card">
      {/* Image */}
      <div className="card-image-wrap">
        <Link to={href}>
          <img src={image} alt={title} className="card-image" loading="lazy" />
        </Link>
        {featured && <span className="label label-featured">Featured</span>}
        <span className={`label label-${statusClass} card-status-label`}>{status}</span>

        {/* Hover tools */}
        <ul className="card-tools">
          <li>
            <button
              className={`card-tool-btn${liked ? ' liked' : ''}`}
              onClick={() => setLiked((p) => !p)}
              title="Favourite"
              aria-label="Add to favourites"
            >
              <svg viewBox="0 0 24 24" fill={liked ? '#e74c3c' : 'none'} stroke={liked ? '#e74c3c' : 'currentColor'} strokeWidth="2" width="16" height="16">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
            </button>
          </li>
          <li>
            <button className="card-tool-btn" title="Add to Compare" aria-label="Add to compare">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
            </button>
          </li>
        </ul>
      </div>

      {/* Body */}
      <div className="card-body">
        <h2 className="card-title">
          <Link to={href}>{title}</Link>
        </h2>
        <ul className="card-amenities">
          <li className="amenity-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/></svg>
            <span className="amenity-label">Beds:</span>
            <span className="amenity-value">{beds}</span>
          </li>
          <li className="amenity-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15"><path d="M9 6 L9 3.5 A2.5 2.5 0 0 1 11.5 1 A2.5 2.5 0 0 1 14 3.5 L14 6"/><rect x="2" y="6" width="20" height="4" rx="2"/><path d="M4 10v10a2 2 0 002 2h12a2 2 0 002-2V10"/></svg>
            <span className="amenity-label">Baths:</span>
            <span className="amenity-value">{baths}</span>
          </li>
          <li className="amenity-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15"><path d="M3 3l18 18M3 21V3m18 18H3"/></svg>
            <span className="amenity-value">{area}</span>
            <span className="amenity-label"> Sq Ft</span>
          </li>
          <li className="amenity-type">{type}</li>
        </ul>
        <div className="card-price">
          <span className="price-amount">{price}</span>
          {pricePostfix && <span className="price-postfix">{pricePostfix}</span>}
        </div>
      </div>
    </div>
  )
}
