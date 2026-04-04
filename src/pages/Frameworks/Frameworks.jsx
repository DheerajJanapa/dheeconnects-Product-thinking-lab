import './Frameworks.css'
import { FRAMEWORKS } from '../../data/frameworks'

export default function Frameworks({ openFW }) {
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
        {FRAMEWORKS.map(f => (
          <div key={f.id} className="fw-full-card" onClick={() => openFW(f.id)}>
            <div className="fwc-icon">{f.icon}</div>
            <div className="fwc-title">{f.title}</div>
            <div className="fwc-desc">{f.desc}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <span className="chip ch-or">{f.tag}</span>
            </div>
            <div className="fwc-ptls">Used in: {f.ptls.join(' · ')}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
