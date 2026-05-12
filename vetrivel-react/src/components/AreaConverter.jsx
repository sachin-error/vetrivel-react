import { useState, useCallback } from 'react'
import './AreaConverter.css'

const UNITS = ['acre', 'cent', 'sqft', 'sqm', 'hectare', 'ground']
const UNIT_LABELS = { acre: 'Acre', cent: 'Cent', sqft: 'Sq.ft', sqm: 'Sq.m', hectare: 'Hectare', ground: 'Ground' }

const CONVERSION = {
  acre:    { cent: 100.009, sqft: 43560,   sqm: 4046.86, hectare: 0.404686,    ground: 18.15,    acre: 1 },
  cent:    { acre: 0.01,   sqft: 435.6,    sqm: 40.4686, hectare: 0.00404686,  ground: 0.1815,   cent: 1 },
  sqft:    { acre: 1/43560, cent: 1/435.6, sqm: 0.092903, hectare: 0.00000929, ground: 0.000416, sqft: 1 },
  sqm:     { acre: 0.000247, cent: 0.0247, sqft: 10.7639, hectare: 0.0001,     ground: 0.0041,   sqm: 1 },
  hectare: { acre: 2.47105, cent: 247.105, sqft: 107639,  sqm: 10000,          ground: 44.87,    hectare: 1 },
  ground:  { acre: 0.055,  cent: 5.5,      sqft: 2400,    sqm: 222.97,         hectare: 0.0223,  ground: 1 },
}

export default function AreaConverter() {
  const [inputVal, setInputVal] = useState('')
  const [fromUnit, setFromUnit] = useState('acre')
  const [toUnit, setToUnit] = useState('cent')
  const [history, setHistory] = useState([])

  const convert = useCallback((val, from, to) => {
    if (!val || isNaN(val)) return ''
    return (parseFloat(val) * CONVERSION[from][to]).toFixed(4)
  }, [])

  const result = convert(inputVal, fromUnit, toUnit)

  const handleInput = (val) => {
    setInputVal(val)
    if (val && !isNaN(val)) {
      const res = convert(val, fromUnit, toUnit)
      const record = `${val} ${UNIT_LABELS[fromUnit]} = ${res} ${UNIT_LABELS[toUnit]}`
      setHistory((prev) => [record, ...prev].slice(0, 5))
    }
  }

  const handleSwap = () => {
    setFromUnit(toUnit)
    setToUnit(fromUnit)
    setInputVal(result)
  }

  return (
    <section className="converter-section">
      <div className="container">
        <div className="converter-card">
          <h2 className="converter-title">Area Converter</h2>

          <div className="converter-row">
            <input
              type="number"
              className="converter-input"
              placeholder="Enter value"
              value={inputVal}
              onChange={(e) => handleInput(e.target.value)}
            />
            <select
              className="converter-select"
              value={fromUnit}
              onChange={(e) => { setFromUnit(e.target.value); handleInput(inputVal) }}
            >
              {UNITS.map((u) => <option key={u} value={u}>{UNIT_LABELS[u]}</option>)}
            </select>
          </div>

          <button className="converter-swap-btn" onClick={handleSwap} title="Swap units">⇅ Swap</button>

          <div className="converter-row">
            <input
              type="text"
              className="converter-input"
              placeholder="Result"
              value={result}
              readOnly
            />
            <select
              className="converter-select"
              value={toUnit}
              onChange={(e) => { setToUnit(e.target.value); handleInput(inputVal) }}
            >
              {UNITS.map((u) => <option key={u} value={u}>{UNIT_LABELS[u]}</option>)}
            </select>
          </div>

          {history.length > 0 && (
            <div className="converter-history">
              <h4 className="history-title">Recent Conversions</h4>
              <ul className="history-list">
                {history.map((item, i) => (
                  <li key={i} className="history-item">{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
