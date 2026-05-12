import { useState } from 'react'
import PropertyCard from '../components/PropertyCard'
import { properties, searchLocations, propertyStatuses } from '../data/siteData'
import './Properties.css'

export default function Properties() {
  const [filters, setFilters] = useState({ status: '', location: '', minPrice: '', maxPrice: '' })
  const [sort, setSort] = useState('featured_top')

  const handleFilter = (e) => {
    const { name, value } = e.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const filtered = properties.filter((p) => {
    if (filters.status && p.statusClass !== filters.status) return false
    return true
  }).sort((a, b) => {
    if (sort === 'price_asc') return parseFloat(a.price.replace(/[^\d]/g, '')) - parseFloat(b.price.replace(/[^\d]/g, ''))
    if (sort === 'price_desc') return parseFloat(b.price.replace(/[^\d]/g, '')) - parseFloat(a.price.replace(/[^\d]/g, ''))
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
  })

  return (
    <main className="properties-page">
      {/* Page Banner */}
      <div className="page-banner">
        <div className="container">
          <h1 className="page-banner-title">All Properties</h1>
          <p className="page-banner-subtitle">Browse our complete portfolio of properties</p>
        </div>
      </div>

      <div className="container">
        {/* Filters Bar */}
        <div className="props-filters-bar">
          <div className="props-filter-group">
            <select name="status" value={filters.status} onChange={handleFilter} className="props-filter-select">
              <option value="">All Status</option>
              <option value="for-rent">For Rent</option>
              <option value="for-sale">For Sale</option>
            </select>
          </div>
          <div className="props-filter-group">
            <select name="location" value={filters.location} onChange={handleFilter} className="props-filter-select">
              <option value="">All Locations</option>
              {searchLocations.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div className="props-sort-group">
            <span className="props-sort-label">Sort by:</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="props-filter-select">
              <option value="featured_top">Featured First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
          <span className="props-count">{filtered.length} properties found</span>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="props-grid">
            {filtered.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="props-empty">
            <p>No properties match your filters. Try adjusting your search.</p>
          </div>
        )}
      </div>
    </main>
  )
}
