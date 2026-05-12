import { useState, useEffect, useCallback } from 'react'
import { siteInfo } from '../data/siteData'
import './SellPopup.css'

const STEPS = ['You Are', 'Purpose', 'Details']

export default function SellPopup({ onClose }) {
  const [step, setStep] = useState(1)
  const [userType, setUserType] = useState('')
  const [purpose, setPurpose] = useState('')
  const [phone, setPhone] = useState('')
  const [propTitle, setPropTitle] = useState('')
  const [propDesc, setPropDesc] = useState('')
  const [phoneErr, setPhoneErr] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const progressPct = step === 1 ? 33 : step === 2 ? 66 : 100

  const handleSubmit = useCallback(() => {
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.length < 7) { setPhoneErr('Enter a valid WhatsApp number (min 7 digits)'); return }
    setPhoneErr('')
    setSubmitting(true)

    const msg = [
      '🏠 New Property Lead – Vetrivel Developers',
      '━━━━━━━━━━━━━━━━━',
      `👤 User Type: ${userType}`,
      `🎯 Purpose: ${purpose}`,
      propTitle ? `📋 Title: ${propTitle}` : null,
      propDesc  ? `📝 Description: ${propDesc}` : null,
      `📞 WhatsApp: +91${phone}`,
      '━━━━━━━━━━━━━━━━━',
      'via vetriveldevelopers.com',
    ].filter(Boolean).join('\n')

    try {
      localStorage.setItem('vetrivel_property_data', JSON.stringify({
        type: userType, purpose, title: propTitle, description: propDesc,
        phone, timestamp: Date.now(),
      }))
    } catch (_) {}

    window.open(`https://wa.me/${siteInfo.whatsappOwner}?text=${encodeURIComponent(msg)}`, '_blank')
    setTimeout(() => { onClose(); setSubmitting(false) }, 900)
  }, [phone, userType, purpose, propTitle, propDesc, onClose])

  return (
    <div className="popup-overlay" role="dialog" aria-modal="true" aria-label="Sell Your Property" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="popup-box">

        {/* Progress bar */}
        <div className="popup-progress-bar">
          <div className="popup-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        {/* Step dots */}
        <div className="popup-steps-row">
          {STEPS.map((label, i) => {
            const n = i + 1
            const isDone = n < step
            const isActive = n === step
            return (
              <div key={label} className={`popup-step-group${isDone ? ' done' : isActive ? ' active' : ''}`}>
                <div className="popup-step-dot">
                  {isDone ? '✓' : n}
                </div>
                <span className="popup-step-label">{label}</span>
                {i < STEPS.length - 1 && <div className="popup-step-line" />}
              </div>
            )
          })}
        </div>

        {/* Header */}
        <div className="popup-header">
          <div>
            <h2 className="popup-title">Let's get you started</h2>
            <p className="popup-subtitle">Tell us about your property in 3 quick steps</p>
          </div>
          <button className="popup-close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* ── Step 1: User Type ──────────────────────────────────────────── */}
        {step === 1 && (
          <div className="popup-panel">
            <h3 className="popup-panel-title">I am a:</h3>
            <div className="popup-options-grid">
              {[
                { val: 'Owner', emoji: '🏠', desc: 'I own the property' },
                { val: 'Agent', emoji: '🤝', desc: "I'm a real estate agent" },
                { val: 'Builder', emoji: '🏗️', desc: "I'm a property developer" },
              ].map(({ val, emoji, desc }) => (
                <button
                  key={val}
                  className={`popup-opt-btn${userType === val ? ' selected' : ''}`}
                  onClick={() => setUserType(val)}
                >
                  <span className="opt-emoji">{emoji}</span>
                  <span className="opt-label">{val}</span>
                  <span className="opt-desc">{desc}</span>
                </button>
              ))}
            </div>
            <div className="popup-nav-row">
              <div />
              <button className="popup-btn-next" onClick={() => setStep(2)} disabled={!userType}>
                Next →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 2: Purpose ────────────────────────────────────────────── */}
        {step === 2 && (
          <div className="popup-panel">
            <h3 className="popup-panel-title">I want to:</h3>
            <div className="popup-options-grid">
              {[
                { val: 'Sell', emoji: '💰', desc: 'Sell my property' },
                { val: 'Rent', emoji: '🔑', desc: 'Rent out my property' },
                { val: 'List as PG', emoji: '🛏️', desc: 'List as paying guest' },
              ].map(({ val, emoji, desc }) => (
                <button
                  key={val}
                  className={`popup-opt-btn${purpose === val ? ' selected' : ''}`}
                  onClick={() => setPurpose(val)}
                >
                  <span className="opt-emoji">{emoji}</span>
                  <span className="opt-label">{val}</span>
                  <span className="opt-desc">{desc}</span>
                </button>
              ))}
            </div>
            <div className="popup-nav-row">
              <button className="popup-btn-back" onClick={() => setStep(1)}>← Back</button>
              <button className="popup-btn-next" onClick={() => setStep(3)} disabled={!purpose}>
                Next →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Details ────────────────────────────────────────────── */}
        {step === 3 && (
          <div className="popup-panel">
            <h3 className="popup-panel-title">Property Details:</h3>

            <div className="popup-field-group">
              <label className="popup-label">Property Title</label>
              <input
                type="text"
                className="popup-input"
                placeholder="e.g. 3BHK Apartment in Nagercoil"
                value={propTitle}
                onChange={(e) => setPropTitle(e.target.value)}
                maxLength={100}
              />
            </div>

            <div className="popup-field-group">
              <label className="popup-label">Description</label>
              <textarea
                className="popup-input popup-textarea"
                placeholder="Describe your property – location, features, nearby landmarks..."
                value={propDesc}
                onChange={(e) => setPropDesc(e.target.value)}
                rows={3}
                maxLength={500}
              />
              <span className="popup-char-count">{propDesc.length} / 500</span>
            </div>

            <div className="popup-field-group">
              <label className="popup-label">WhatsApp Number *</label>
              <div className="popup-phone-row">
                <span className="popup-phone-prefix">+91</span>
                <input
                  type="tel"
                  className="popup-input popup-phone-input"
                  placeholder="Enter 10-digit number"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value.replace(/\D/g, '')); setPhoneErr('') }}
                  maxLength={10}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit() }}
                />
              </div>
              {phoneErr && <span className="popup-error">⚠ {phoneErr}</span>}
            </div>

            <div className="popup-nav-row">
              <button className="popup-btn-back" onClick={() => setStep(2)}>← Back</button>
              <button
                className="popup-btn-submit"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? 'Opening WhatsApp…' : '💬 Start Now on WhatsApp'}
              </button>
            </div>
            <p className="popup-disclaimer">After WhatsApp, you'll be taken to our full property form.</p>
          </div>
        )}

      </div>
    </div>
  )
}
