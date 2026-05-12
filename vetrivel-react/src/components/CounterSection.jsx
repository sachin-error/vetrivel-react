import { useState, useEffect, useRef } from 'react'
import { counters } from '../data/siteData'
import './CounterSection.css'

function CounterItem({ item, animate }) {
  const [count, setCount] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!animate) return
    const duration = 2000
    const start = performance.now()
    const step = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.ceil(eased * item.target))
      if (progress < 1) rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [animate, item.target])

  return (
    <div className="counter-item">
      <div className="counter-icon-box">
        <img src={item.icon} alt={item.label} loading="lazy" />
      </div>
      <div className="counter-text">
        <div className="counter-number-wrap">
          <h2 className="counter-number">{count}</h2>
          {item.suffix && <span className="counter-suffix">{item.suffix}</span>}
        </div>
        <p className="counter-label">{item.label}</p>
      </div>
    </div>
  )
}

export default function CounterSection() {
  const [animate, setAnimate] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animate) setAnimate(true)
      },
      { threshold: 0.3 }
    )
    const el = sectionRef.current
    if (el) observer.observe(el)
    return () => { if (el) observer.unobserve(el) }
  }, [animate])

  return (
    <section className="counter-section" ref={sectionRef}>
      <div className="container">
        <div className="counter-grid">
          {counters.map((item) => (
            <CounterItem key={item.label} item={item} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  )
}
