import { Link } from 'react-router-dom'
import { propertyCategories } from '../data/siteData'
import './PropertyCategories.css'

export default function PropertyCategories() {
  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-title-wrap categories-title-wrap">
          <h2 className="section-title">Explore Vetrivel Properties</h2>
          <p className="section-subtitle">Find the perfect property that matches your lifestyle and budget with Vetrivel Developers.</p>
        </div>

        <div className="categories-grid">
          {propertyCategories.map((cat) => (
            <div className="category-item" key={cat.label}>
              <div
                className="category-thumb"
                style={{ backgroundImage: `url(${cat.image})` }}
              >
                <Link to={cat.href} className="category-link">
                  <div className="category-overlay">
                    <div className="category-text">
                      <div className="category-label">{cat.label}</div>
                      <div className="category-count">{cat.count} Properties</div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
