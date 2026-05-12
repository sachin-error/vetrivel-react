import { useState } from 'react'
import { Link } from 'react-router-dom'
import PropertyCard from './PropertyCard'
import { properties } from '../data/siteData'
import './PropertyGrid.css'

const INITIAL_COUNT = 6

export default function PropertyGrid() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT)
  const [loading, setLoading] = useState(false)

  const handleLoadMore = () => {
    setLoading(true)
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 3, properties.length))
      setLoading(false)
    }, 600)
  }

  const visibleProperties = properties.slice(0, visibleCount)
  const hasMore = visibleCount < properties.length

  return (
    <section className="property-grid-section">
      <div className="container">
        {/* Section Title */}
        <div className="section-title-wrap">
          <h2 className="section-title">Discover Your Dream Property with Vetrivel Developers</h2>
          <p className="section-subtitle">Browse our handpicked properties including apartments, villas, and plots in prime locations.</p>
        </div>

        {/* Grid */}
        <div className="property-grid">
          {visibleProperties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="load-more-wrap">
            <button
              className="btn btn-outlined load-more-btn"
              onClick={handleLoadMore}
              disabled={loading}
            >
              {loading ? (
                <><span className="spinner" />Loading...</>
              ) : (
                'Load More'
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
