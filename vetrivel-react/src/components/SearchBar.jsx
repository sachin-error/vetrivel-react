import { useState } from 'react'
import { searchLocations, searchAreas, propertyStatuses } from '../data/siteData'
import './SearchBar.css'

export default function SearchBar() {
  const [form, setForm] = useState({
    keyword: '', location: '', area: '', status: '',
    beds: '', baths: '', minPrice: '', maxPrice: '',
    minArea: '', maxArea: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams(Object.entries(form).filter(([, v]) => v))
    window.location.href = `/search-results?${params}`
  }

  return (
    <section className="search-section">
      <div className="container">
        <div className="search-label">
          <svg width="16" height="16" viewBox="0 0 512 512" fill="#00aeff">
            <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"/>
          </svg>
          <span>Find your next home</span>
        </div>
        <form className="search-form" onSubmit={handleSubmit}>
          {/* Keyword */}
          <div className="search-field search-field-lg">
            <input
              type="text"
              name="keyword"
              value={form.keyword}
              onChange={handleChange}
              placeholder="Search..."
              className="search-input"
            />
          </div>

          {/* Location */}
          <div className="search-field">
            <select name="location" value={form.location} onChange={handleChange} className="search-select">
              <option value="">Location</option>
              {searchLocations.map((loc) => (
                <option key={loc} value={loc.toLowerCase()}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Area */}
          <div className="search-field">
            <select name="area" value={form.area} onChange={handleChange} className="search-select">
              <option value="">Area</option>
              {searchAreas.map((a) => (
                <option key={a} value={a.toLowerCase()}>{a}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div className="search-field">
            <select name="status" value={form.status} onChange={handleChange} className="search-select">
              <option value="">All Status</option>
              {propertyStatuses.map((s) => (
                <option key={s} value={s.toLowerCase().replace(/ /g, '-')}>{s}</option>
              ))}
            </select>
          </div>

          {/* Beds */}
          <div className="search-field">
            <select name="beds" value={form.beds} onChange={handleChange} className="search-select">
              <option value="">Bedrooms</option>
              {[1,2,3,4,5,6,7,8,9,10].map((n) => <option key={n} value={n}>{n}</option>)}
              <option value="any">Any</option>
            </select>
          </div>

          {/* Min Price */}
          <div className="search-field">
            <select name="minPrice" value={form.minPrice} onChange={handleChange} className="search-select">
              <option value="">Min. Price</option>
              {[1000,5000,10000,50000,100000,200000,500000,1000000,2000000,5000000].map((p) => (
                <option key={p} value={p}>₹{p.toLocaleString('en-IN')}</option>
              ))}
            </select>
          </div>

          {/* Max Price */}
          <div className="search-field">
            <select name="maxPrice" value={form.maxPrice} onChange={handleChange} className="search-select">
              <option value="">Max. Price</option>
              {[50000,100000,200000,500000,1000000,2000000,5000000,10000000].map((p) => (
                <option key={p} value={p}>₹{p.toLocaleString('en-IN')}</option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div className="search-field search-submit-field">
            <button type="submit" className="btn btn-primary search-btn">Search</button>
          </div>
        </form>
      </div>
    </section>
  )
}
