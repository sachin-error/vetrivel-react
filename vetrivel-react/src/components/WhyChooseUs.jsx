import { features } from '../data/siteData'
import './WhyChooseUs.css'

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="container">
        <div className="section-title-wrap why-title-wrap">
          <h2 className="section-title">Why Choose Vetrivel Developers?</h2>
          <p className="section-subtitle">"Your trusted partner in buying, selling, and investing in real estate."</p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div className="feature-item" key={feature.title}>
              <div className="feature-inner">
                <div className="feature-icon">
                  <img src={feature.icon} alt={feature.title} loading="lazy" />
                </div>
                <div className="feature-content">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-body">{feature.body}</p>
                  <a href="#" className="feature-link">Read More</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
