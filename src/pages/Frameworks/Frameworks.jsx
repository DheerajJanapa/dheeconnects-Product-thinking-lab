import './Frameworks.css'

// Helper: safely get valid items
function getValid(arr) {
  if (!Array.isArray(arr)) return []
  return arr.filter(item => {
    const isValid = item && item.title
    if (!isValid && item) console.warn('Skipping malformed Framework row:', item)
    return isValid
  })
}
export default function Frameworks({ openFW, frameworks = [] }) {
  const safeFrameworks = getValid(frameworks)
  return (
    <div className="fw-pg">
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div className="fw-pg-tag">PM Toolkit</div>
        <div className="fw-pg-title">Frameworks</div>
        <div className="fw-pg-sub">Reusable mental models used across all PTLs. Build your PM thinking toolkit.</div>
      </div>

      {/* Grid */}
      <div className="fw-full-grid">
        {safeFrameworks.length > 0 ? safeFrameworks.map(f => (
          <div key={f.id} className="fw-full-card" onClick={() => openFW(f.id)}>
            <div className="fwc-icon">{f.icon}</div>
            <div className="fwc-title">{f.title}</div>
            <div className="fwc-desc">{f.desc}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <span className="chip ch-or">{f.tag}</span>
            </div>
            {f.ptls && Array.isArray(f.ptls) && <div className="fwc-ptls">Used in: {f.ptls.join(' · ')}</div>}
          </div>
        )) : <div className="resources-text" style={{gridColumn: '1/-1'}}>No frameworks available.</div>}
      </div>
    </div>
  )
}
