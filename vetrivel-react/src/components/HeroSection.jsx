// import { useState } from 'react'
// import { heroContent, siteInfo } from '../data/siteData'
// import './HeroSection.css'

// export default function HeroSection() {
//   const [form, setForm] = useState({ name: '', phone: '', email: '', location: '', consent: false })
//   const [errors, setErrors] = useState({})

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target
//     setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
//     setErrors((prev) => ({ ...prev, [name]: '' }))
//   }

//   const validate = () => {
//     const errs = {}
//     if (!form.name.trim()) errs.name = 'Name is required'
//     if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) errs.phone = 'Valid phone required'
//     if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required'
//     if (!form.location) errs.location = 'Select a location'
//     if (!form.consent) errs.consent = 'Please give consent'
//     return errs
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     const errs = validate()
//     if (Object.keys(errs).length > 0) { setErrors(errs); return }

//     const message = `New Enquiry:\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nLocation: ${form.location}`
//     const url = `https://wa.me/${siteInfo.whatsappOwner}?text=${encodeURIComponent(message)}`
//     window.open(url, '_blank')
//     setForm({ name: '', phone: '', email: '', location: '', consent: false })
//   }

//   return (
//     <section
//       className="hero-section"
//       style={{ backgroundImage: 'url(/images/hero-bg.png)' }}
//     >
//       <div className="hero-overlay" />
//       <div className="container hero-container">
//         {/* Left: Title & Subtitle */}
//         <div className="hero-left fade-in">
//           <h2 className="hero-title">{heroContent.title}</h2>
//           <p className="hero-subtitle">{heroContent.subtitle}</p>
//         </div>

//         {/* Right: Contact Form */}
//         <div className="hero-right fade-in">
//           <div className="contact-form-card">
//             <h2 className="cf-heading">Get In Touch</h2>
//             <form onSubmit={handleSubmit} noValidate>
//               <div className="cf-row">
//                 <div className="cf-field">
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Name"
//                     value={form.name}
//                     onChange={handleChange}
//                     className={errors.name ? 'cf-input error' : 'cf-input'}
//                   />
//                   {errors.name && <span className="cf-error">{errors.name}</span>}
//                 </div>
//                 <div className="cf-field">
//                   <input
//                     type="text"
//                     name="phone"
//                     placeholder="Phone"
//                     value={form.phone}
//                     onChange={handleChange}
//                     className={errors.phone ? 'cf-input error' : 'cf-input'}
//                   />
//                   {errors.phone && <span className="cf-error">{errors.phone}</span>}
//                 </div>
//               </div>
//               <div className="cf-field">
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Email"
//                   value={form.email}
//                   onChange={handleChange}
//                   className={errors.email ? 'cf-input error' : 'cf-input'}
//                 />
//                 {errors.email && <span className="cf-error">{errors.email}</span>}
//               </div>
//               <div className="cf-field">
//                 <select
//                   name="location"
//                   value={form.location}
//                   onChange={handleChange}
//                   className={errors.location ? 'cf-input cf-select error' : 'cf-input cf-select'}
//                 >
//                   <option value="">Select Location</option>
//                   <option value="Nagercoil">Nagercoil</option>
//                   <option value="Kanyakumari">Kanyakumari</option>
//                 </select>
//                 {errors.location && <span className="cf-error">{errors.location}</span>}
//               </div>
//               <label className="cf-checkbox-label">
//                 <input
//                   type="checkbox"
//                   name="consent"
//                   checked={form.consent}
//                   onChange={handleChange}
//                 />
//                 <span>I consent to having this website store my submitted information</span>
//               </label>
//               {errors.consent && <span className="cf-error">{errors.consent}</span>}
//               <button type="submit" className="cf-submit-btn">Submit</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }


import { useState } from 'react'
import { heroContent } from '../data/siteData'
import SellPopup from './SellPopup'
import './HeroSection.css'

export default function HeroSection() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  return (
    <section
      className="hero-section"
      style={{ backgroundImage: 'url(/images/hero-bg.png)' }}
    >
      <div className="hero-overlay" />
      <div className="container hero-container">
        {/* Left: Title & Subtitle */}
        <div className="hero-left fade-in">
          <h2 className="hero-title">{heroContent.title}</h2>
          <p className="hero-subtitle">{heroContent.subtitle}</p>
        </div>

        {/* Right: Sell Your Property Button */}
        <div className="hero-right fade-in">
          <div className="hero-cta-wrapper">
            <button 
              className="sell-property-btn"
              onClick={() => setIsPopupOpen(true)}
            >
              List Your Property
            </button>
          </div>
        </div>
      </div>

      {/* Sell Property Popup */}
      {isPopupOpen && <SellPopup onClose={() => setIsPopupOpen(false)} />}
    </section>
  )
}