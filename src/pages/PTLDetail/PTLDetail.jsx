import { useEffect } from 'react'
import ContentEngine from '../../components/ContentRenderer/ContentRenderer'

// Section type→color map
const TYPE_COLORS = {
  'growth-strategy': { c: 'var(--or)', bg: 'var(--or-d)', label: 'Growth Strategy' },
  'system-pm':       { c: 'var(--bl)', bg: 'var(--bl-d)', label: 'System PM' },
  'marketplace':     { c: 'var(--gn)', bg: 'var(--gn-d)', label: 'Marketplace' },
  'ai-use-case':     { c: 'var(--pu)', bg: 'var(--pu-d)', label: 'AI Use Case' },
  'breakdown':       { c: 'var(--re)', bg: 'var(--re-d)', label: 'Product Breakdown' },
  'guessmetrics':    { c: 'var(--or)', bg: 'var(--or-d)', label: 'Guessmetrics' },
}

// ── MAIN COMPONENT ────────────────────────────────────────

export default function PTLDetail({ ptl, openDetail, goBack, totalPTLs }) {
  const tc = TYPE_COLORS[ptl.type] || TYPE_COLORS['breakdown']

  function jumpTo(id) {
    const el = document.getElementById(`rs-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="dtl-wrap">
      {/* Back button */}
      <button className="dtl-back" onClick={goBack}>← Back</button>

      {/* Hero card */}
      <div className="dtl-hero">
        <div className="dh-thumb" style={{ background: `linear-gradient(140deg,${tc.bg},var(--bg2))` }}>
          {ptl.icon}
        </div>
        <div className="dh-type-strip" style={{ background: tc.bg, color: tc.c }}>
          {tc.label.toUpperCase()} &nbsp;·&nbsp; {ptl.lL.toUpperCase()} LENS &nbsp;·&nbsp; {ptl.dL.toUpperCase()}
        </div>
        <div className="dh-body">
          <div className="dh-n">PTL {ptl.num} &nbsp;·&nbsp; {ptl.date} &nbsp;·&nbsp; {ptl.rt} read</div>
          <div className="dh-title">{ptl.title}</div>
          <div className="dh-prob">{ptl.problem}</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="chip ch-or">{ptl.lL}</span>
            <span className="chip ch-bl">{ptl.dL}</span>
            <span className="chip" style={{ background: tc.bg, color: tc.c, border: `1px solid ${tc.c}33` }}>
              {tc.label}
            </span>
          </div>
        </div>
      </div>

      {/* Body + Sidebar */}
      <div className="dtl-layout">
        {/* Main content */}
        <div className="dtl-body">
          {/* Jump chips */}
          <div className="j-chips">
            {ptl.sections && Array.isArray(ptl.sections) && ptl.sections.map(s => (
              s.label && <div key={s.id} className="j-chip" onClick={() => jumpTo(s.id)}>{s.label}</div>
            ))}
          </div>

          {/* Sections */}
          {ptl.sections && Array.isArray(ptl.sections) && ptl.sections.map(s => (
            <ContentEngine key={s.id || Math.random()} section={s} tc={tc} />
          ))}

          {/* Prev / Next nav */}
          <div className="dtl-nav">
            {ptl.id > 1 && (
              <button className="btn-ghost" style={{ fontSize: 13, padding: '10px 20px' }} onClick={() => openDetail(ptl.id - 1)}>
                ← Previous PTL
              </button>
            )}
            {ptl.id < totalPTLs && (
              <button className="btn-or" style={{ fontSize: 13, padding: '10px 20px' }} onClick={() => openDetail(ptl.id + 1)}>
                Next PTL →
              </button>
            )}
          </div>
        </div>

        {/* TOC Sidebar */}
        <div className="dtl-sb">
          <div className="toc-lbl">In This PTL</div>
          {ptl.sections && Array.isArray(ptl.sections) && ptl.sections.map(s => (
            s.label && <button key={s.id} className="toc-i" onClick={() => jumpTo(s.id)}>
              {s.label}
            </button>
          ))}
          <div className="toc-div" />
          
          {ptl.resource_url && (
            <a href={ptl.resource_url} target="_blank" rel="noopener noreferrer" className="sb-act" style={{ background: 'var(--or-d)', color: 'var(--or)', fontWeight: 'bold' }}>
              {ptl.resource_type === 'pdf' ? '📄 View Resource' : '📊 View Slides'}
            </a>
          )}
          
          <button className="sb-act">↗ Share on LinkedIn</button>
          <button className="sb-act">⊕ Save to Collection</button>
          <div className="toc-div" />
          <div style={{ fontSize: 10, color: 'var(--tx3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 7, fontWeight: 700 }}>PTL Type</div>
          <span className="chip" style={{ background: tc.bg, color: tc.c, border: `1px solid ${tc.c}33`, fontSize: 11 }}>
            {tc.label}
          </span>
        </div>
      </div>
    </div>
  )
}
