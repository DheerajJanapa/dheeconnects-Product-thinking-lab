import { useEffect } from 'react'
import { PTLS } from '../../data/ptls'

// Section type→color map
const TYPE_COLORS = {
  'growth-strategy': { c: 'var(--or)', bg: 'var(--or-d)', label: 'Growth Strategy' },
  'system-pm':       { c: 'var(--bl)', bg: 'var(--bl-d)', label: 'System PM' },
  'marketplace':     { c: 'var(--gn)', bg: 'var(--gn-d)', label: 'Marketplace' },
  'ai-use-case':     { c: 'var(--pu)', bg: 'var(--pu-d)', label: 'AI Use Case' },
  'breakdown':       { c: 'var(--re)', bg: 'var(--re-d)', label: 'Product Breakdown' },
  'guessmetrics':    { c: 'var(--or)', bg: 'var(--or-d)', label: 'Guessmetrics' },
}

// ── SECTION RENDERERS ─────────────────────────────────────

function MetricsSection({ cards }) {
  return (
    <div className="met-2">
      {cards.map((c, i) => (
        <div key={i} className="met-card">
          <div className="met-val">{c.v}</div>
          <div className="met-chg">{c.c}</div>
          <div className="met-lbl">{c.l}</div>
        </div>
      ))}
    </div>
  )
}

function FunnelSection({ steps }) {
  return (
    <div className="funnel">
      {steps.map((st, i) => (
        <div key={i}>
          {i > 0 && (
            <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--or)', padding: '2px 0' }}>↓</div>
          )}
          <div className="funnel-step">
            <div className="funnel-label">{st.label}</div>
            <div className="funnel-val">{st.val}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function FlywheelSection({ nodes }) {
  return (
    <div className="flywheel">
      {nodes.map((n, i) => (
        <div key={i} className="fw-node">
          {i > 0 && <div className="fw-node-arrow">↗</div>}
          <div className="fw-node-n">{n.n}</div>
          <div className="fw-node-t">{n.title}</div>
          <div className="fw-node-d">{n.desc}</div>
        </div>
      ))}
    </div>
  )
}

function ArchSection({ layers }) {
  return (
    <div className="arch">
      {layers.map((l, i) => (
        <div key={i}>
          {i > 0 && <div className="arch-connector">↓</div>}
          <div className="arch-layer">
            <div className="arch-icon">{l.icon}</div>
            <div>
              <div className="arch-label">{l.label}</div>
              <div className="arch-desc">{l.desc}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function LoopSection({ nodes }) {
  return (
    <div className="loop-grid">
      {nodes.map((n, i) => (
        <div key={i} className="loop-node">
          <div className="loop-node-t">{n.title}</div>
          <div className="loop-node-d">{n.desc}</div>
        </div>
      ))}
    </div>
  )
}

function SystemMapSection({ layers }) {
  return (
    <div className="sys-map">
      {layers.map((l, i) => (
        <div key={i} className="sys-layer" style={{ borderLeftColor: l.color }}>
          <div className="sys-layer-t" style={{ color: l.color }}>{l.title}</div>
          <div className="sys-layer-items">
            {l.items.map((item, j) => (
              <div key={j} className="sys-item">{item}</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ExperimentSection({ items, tc }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: 'flex', gap: 14, padding: '12px 14px', background: 'var(--b1)', borderRadius: 10, border: '1px solid var(--b1)' }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, color: tc.c, flexShrink: 0, paddingTop: 1, letterSpacing: '0.5px', minWidth: 80 }}>{it.step}</div>
          <div style={{ fontSize: 13, color: 'var(--tx2)', lineHeight: 1.65 }}>{it.desc}</div>
        </div>
      ))}
    </div>
  )
}

function ComparisonSection({ rows }) {
  if (!rows || rows.length === 0) return null
  const keys = Object.keys(rows[0])
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="cmp-table">
        <thead>
          <tr>
            <th>Aspect</th>
            <th>{keys[1]}</th>
            <th>{keys[2]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td style={{ color: 'var(--tx3)', fontWeight: 600 }}>{r[keys[0]]}</td>
              <td>{r[keys[1]]}</td>
              <td>{r[keys[2]]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function HypothesisSection({ text }) {
  return <div className="hyp-box">"{text}"</div>
}

// Master section renderer
function Section({ s, tc }) {
  let inner
  if      (s.type === 'metrics')    inner = <MetricsSection    cards={s.cards}  />
  else if (s.type === 'funnel')     inner = <FunnelSection     steps={s.steps}  />
  else if (s.type === 'flywheel')   inner = <FlywheelSection   nodes={s.nodes}  />
  else if (s.type === 'arch')       inner = <ArchSection       layers={s.layers}/>
  else if (s.type === 'loop')       inner = <LoopSection       nodes={s.nodes}  />
  else if (s.type === 'system-map') inner = <SystemMapSection  layers={s.layers}/>
  else if (s.type === 'experiment') inner = <ExperimentSection items={s.items} tc={tc} />
  else if (s.type === 'comparison') inner = <ComparisonSection rows={s.rows}   />
  else if (s.type === 'hypothesis') inner = <HypothesisSection text={s.text}   />
  else                              inner = <p>{s.content}</p>

  return (
    <div className="r-sec" id={`rs-${s.id}`}>
      <div className="rs-lbl">{s.label}</div>
      {inner}
    </div>
  )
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
            {ptl.sections.map(s => (
              <div key={s.id} className="j-chip" onClick={() => jumpTo(s.id)}>{s.label}</div>
            ))}
          </div>

          {/* Sections */}
          {ptl.sections.map(s => (
            <Section key={s.id} s={s} tc={tc} />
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
          {ptl.sections.map(s => (
            <button key={s.id} className="toc-i" onClick={() => jumpTo(s.id)}>
              {s.label}
            </button>
          ))}
          <div className="toc-div" />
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
