import { useState } from 'react'
import './ContactForm.css'

export default function ContactForm() {
  const [form, setForm] = useState({
    address: '', city: '', zip: '',
    firstName: '', lastName: '', email: '',
  })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('success')
    setTimeout(() => setStatus(''), 4000)
    setForm({ address: '', city: '', zip: '', firstName: '', lastName: '', email: '' })
  }

  return (
    <section className="contact-form-section">
      <div className="container">
        <div className="contact-form-inner">
          {/* Left: Title + Form */}
          <div className="contact-form-left">
            <div className="section-title-wrap">
              <h2 className="section-title">Contact us today to find your perfect property with Vetri Vel Developers.</h2>
              <p className="section-subtitle">Fill in your details and let Vetri Vel Developers help you find the perfect property.</p>
            </div>

            {status === 'success' && (
              <div className="form-success-msg">
                ✓ Thank you! We'll get back to you soon.
              </div>
            )}

            <form className="contact-form-fields" onSubmit={handleSubmit}>
              {/* Row 1: Address, City, Zip */}
              <div className="cf-group cf-group-3">
                <div className="cf-field cf-wide">
                  <label className="cf-label">Property Address *</label>
                  <input
                    type="text" name="address" value={form.address}
                    onChange={handleChange} placeholder="Address"
                    className="cf-control" required
                  />
                </div>
                <div className="cf-field">
                  <label className="cf-label">City *</label>
                  <input
                    type="text" name="city" value={form.city}
                    onChange={handleChange} placeholder="City"
                    className="cf-control" required
                  />
                </div>
                <div className="cf-field">
                  <label className="cf-label">Zip Code *</label>
                  <input
                    type="text" name="zip" value={form.zip}
                    onChange={handleChange} placeholder="Zip Code"
                    className="cf-control" required
                  />
                </div>
              </div>

              {/* Row 2: Name, Email, Submit */}
              <div className="cf-group cf-group-4">
                <div className="cf-field">
                  <input
                    type="text" name="firstName" value={form.firstName}
                    onChange={handleChange} placeholder="First Name"
                    className="cf-control" required
                  />
                </div>
                <div className="cf-field">
                  <input
                    type="text" name="lastName" value={form.lastName}
                    onChange={handleChange} placeholder="Last Name"
                    className="cf-control" required
                  />
                </div>
                <div className="cf-field">
                  <input
                    type="email" name="email" value={form.email}
                    onChange={handleChange} placeholder="Email"
                    className="cf-control" required
                  />
                </div>
                <div className="cf-field cf-submit">
                  <button type="submit" className="btn btn-primary cf-submit-btn">Submit</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
