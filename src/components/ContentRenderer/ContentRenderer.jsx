import './ContentRenderer.css'

export function MetricsSection({ cards }) {
  if (!cards) return null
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

export function FunnelSection({ steps }) {
  if (!steps) return null
  return (
    <div className="funnel">
      {steps.map((st, i) => (
        <div key={i}>
          {i > 0 && <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--or)', padding: '2px 0' }}>↓</div>}
          <div className="funnel-step">
            <div className="funnel-label">{st.label}</div>
            <div className="funnel-val">{st.val}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function FlywheelSection({ nodes }) {
  if (!nodes) return null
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

export function ArchSection({ layers }) {
  if (!layers) return null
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

export function LoopSection({ nodes }) {
  if (!nodes) return null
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

export function SystemMapSection({ layers }) {
  if (!layers) return null
  return (
    <div className="sys-map">
      {layers.map((l, i) => (
        <div key={i} className="sys-layer" style={{ borderLeftColor: l.color || 'var(--tx3)' }}>
          <div className="sys-layer-t" style={{ color: l.color || 'var(--tx)' }}>{l.title}</div>
          <div className="sys-layer-items">
            {l.items?.map((item, j) => (
              <div key={j} className="sys-item">{item}</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function ExperimentSection({ items, tc }) {
  if (!items) return null
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: 'flex', gap: 14, padding: '12px 14px', background: 'var(--b1)', borderRadius: 10, border: '1px solid var(--b1)' }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700, color: tc?.c || 'var(--or)', flexShrink: 0, paddingTop: 1, letterSpacing: '0.5px', minWidth: 80 }}>{it.step}</div>
          <div style={{ fontSize: 13, color: 'var(--tx2)', lineHeight: 1.65 }}>{it.desc}</div>
        </div>
      ))}
    </div>
  )
}

export function ComparisonSection({ rows }) {
  if (!rows || rows.length === 0) return null
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="cmp-table">
        <thead>
          <tr>
            <th>Aspect</th>
            <th>Option A</th>
            <th>Option B</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td style={{ color: 'var(--tx3)', fontWeight: 600 }}>{r.aspect || Object.values(r)[0]}</td>
              <td>{r.col1 || Object.values(r)[1]}</td>
              <td>{r.col2 || Object.values(r)[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function HypothesisSection({ text }) {
  if (!text) return null
  return <div className="hyp-box">"{text}"</div>
}

export function TextSection({ content }) {
  if (!content) return null
  return <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7, color: 'var(--tx2)', fontSize: 14 }}>{content}</div>
}

export function BulletSection({ items, tc }) {
  if (!items) return null
  return (
    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12, margin: 0 }}>
      {items.map((it, i) => (
        <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <span style={{ color: tc?.c || 'var(--or)', marginTop: 2 }}>✦</span>
          <span style={{ color: 'var(--tx2)', lineHeight: 1.6, fontSize: 14 }}>{it}</span>
        </li>
      ))}
    </ul>
  )
}

export function InsightSection({ title, desc, tc }) {
  return (
    <div style={{ background: tc?.bg || 'var(--b1)', padding: '20px 24px', borderRadius: 12, border: `1px solid ${(tc?.c || 'var(--tx3)')}40` }}>
      {title && <h4 style={{ color: tc?.c || 'var(--tx)', margin: '0 0 8px 0', fontSize: 16 }}>{title}</h4>}
      <p style={{ margin: 0, color: 'var(--tx2)', lineHeight: 1.6, fontSize: 14 }}>{desc}</p>
    </div>
  )
}

// Master Content Engine Renderer
export default function ContentEngine({ section, tc = { c: 'var(--or)', bg: 'var(--b1)' } }) {
  const s = section
  let inner = <p style={{color:'var(--re)'}}>Unsupported or empty block format</p>
  
  if (!s || !s.type) return null

  if      (s.type === 'metrics')    inner = <MetricsSection    cards={s.cards}  />
  else if (s.type === 'funnel')     inner = <FunnelSection     steps={s.steps}  />
  else if (s.type === 'flywheel')   inner = <FlywheelSection   nodes={s.nodes}  />
  else if (s.type === 'arch')       inner = <ArchSection       layers={s.layers}/>
  else if (s.type === 'loop')       inner = <LoopSection       nodes={s.nodes}  />
  else if (s.type === 'system-map') inner = <SystemMapSection  layers={s.layers}/>
  else if (s.type === 'experiment') inner = <ExperimentSection items={s.items} tc={tc} />
  else if (s.type === 'comparison' || s.type === 'table') inner = <ComparisonSection rows={s.rows}   />
  else if (s.type === 'hypothesis' || s.type === 'quote') inner = <HypothesisSection text={s.text}   />
  else if (s.type === 'text')       inner = <TextSection       content={s.content} />
  else if (s.type === 'bullets')    inner = <BulletSection     items={s.items} tc={tc} />
  else if (s.type === 'insight')    inner = <InsightSection    title={s.title} desc={s.desc} tc={tc} />
  else if (s.content)               inner = <TextSection       content={s.content} />

  return (
    <div className="cr-sec" id={`rs-${s.id}`}>
      {s.label && <div className="cr-sec-lbl">{s.label}</div>}
      {inner}
    </div>
  )
}
