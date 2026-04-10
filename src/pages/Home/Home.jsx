import './Home.css'
// Helper: safely get valid items
function getValid(arr) {
  if (!Array.isArray(arr)) return []
  return arr.filter(item => {
    const isValid = item && (item.title || item.name)
    if (!isValid && item) console.warn('Skipping malformed data row:', item)
    return isValid
  })
}
// Helper: difficulty color
function diffColor(d) {
  return d === 'advanced' ? 'var(--bl)' : d === 'intermediate' ? 'var(--or)' : 'var(--gn)'
}

const TYPE_COLORS = {
  'growth-strategy': { c: 'var(--or)', bg: 'var(--or-d)', label: 'Growth Strategy' },
  'system-pm':       { c: 'var(--bl)', bg: 'var(--bl-d)', label: 'System PM' },
  'marketplace':     { c: 'var(--gn)', bg: 'var(--gn-d)', label: 'Marketplace' },
  'ai-use-case':     { c: 'var(--pu)', bg: 'var(--pu-d)', label: 'AI Use Case' },
  'breakdown':       { c: 'var(--re)', bg: 'var(--re-d)', label: 'Product Breakdown' },
  'guessmetrics':    { c: 'var(--or)', bg: 'var(--or-d)', label: 'Guessmetrics' },
}

// Netflix-style horizontal card
function NRCard({ ptl, openDetail }) {
  const tc = TYPE_COLORS[ptl.type] || TYPE_COLORS['breakdown']
  const formattedNum = ptl.ptl_number ? String(ptl.ptl_number).padStart(2, '0') : (ptl.num ? String(ptl.num).padStart(2, '0') : '')
  const displayNum = formattedNum ? `PTL${formattedNum}` : ''

  return (
    <div className="nr-card" onClick={() => openDetail(ptl.id)}>
      <div className="nrc-thumb" style={{ background: `linear-gradient(140deg,${tc.bg},var(--bg2))` }}>
        {ptl.cover_image ? (
          <img src={ptl.cover_image} alt="" className="ptlc-cover-img" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} />
        ) : (
          <span style={{ opacity: 0.22, fontFamily: "'Syne',sans-serif", fontSize: 44, position: 'relative', zIndex: 1 }}>{ptl.icon}</span>
        )}
        {ptl.badge && <div className={`card-badge b-${ptl.badge}`} style={{ zIndex: 2 }}>{ptl.badge}</div>}
      </div>
      <div className="nrc-body">
        <div className="nrc-n">{ptl.dL.toUpperCase()} {displayNum && `· ${displayNum}`}</div>
        <div className="nrc-title">{ptl.title}</div>
        <div className="nrc-insight">{ptl.summary || ptl.insight}</div>
        <div className="nrc-chips">
          <span className="chip ch-or">{ptl.lL}</span>
          <span className="chip ch-bl">{ptl.tL || ptl.type}</span>
        </div>
        <div className="nrc-meta">
          <span>{ptl.published_at ? new Date(ptl.published_at).toLocaleDateString() : ptl.date}</span>
          <span style={{ color: diffColor(ptl.diff || ptl.difficulty), fontWeight: 600 }}>{ptl.diff || ptl.difficulty}</span>
        </div>
      </div>
    </div>
  )
}

// Experience card (home preview)
function ExpCard({ exp }) {
  const pct = Math.round((exp.total - exp.seats) / exp.total * 100)
  return (
    <div className="exp-card">
      <div className={`ec-mode ${exp.mode === 'online' ? 'ec-online' : 'ec-offline'}`}>
        {exp.mode === 'online' ? '● Online' : '◉ In-Person'}
      </div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.3, marginBottom: 5 }}>{exp.title}</div>
      <div style={{ fontSize: 13, color: 'var(--tx2)', marginBottom: 6 }}>{exp.host}</div>
      <div style={{ fontSize: 12, color: 'var(--tx3)', marginBottom: 10 }}>📅 {exp.date}</div>
      <div style={{ fontSize: 13, color: 'var(--tx2)', lineHeight: 1.6, marginBottom: 10 }}>{exp.desc}</div>
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 11, color: 'var(--tx3)' }}>
        <span>{exp.seats} seats left</span>
        <div className="seats-bar"><div className="seats-fill" style={{ width: `${pct}%` }} /></div>
        <span>{exp.total} total</span>
      </div>
      <button className="ec-btn">{exp.cta}</button>
    </div>
  )
}

// Pulse preview card (horizontal scroll)
function PulsePrevCard({ item, openDetail, navigate }) {
  function handleClick() {
    if (item.ptlId) openDetail(item.ptlId)
    else if (item.expTab) navigate('experiences')
    else if (item.fwId) navigate('frameworks')
  }
  return (
    <div
      className="pulse-prev-card"
      style={{ '--accent-c': item.color }}
      onClick={handleClick}
    >
      <div className="ppv-icon" style={{ background: item.bg }}>{item.icon}</div>
      <div className="ppv-cat" style={{ color: item.color }}>{item.cat}</div>
      <div className="ppv-title">{item.title}</div>
      <div className="ppv-time">{item.time}</div>
    </div>
  )
}

export default function Home({ navigate, openDetail, openFW, ptls = [], frameworks = [], experiences = [], pulse = [] }) {
  const safePtls = getValid(ptls)
  const safeFrameworks = getValid(frameworks)
  const safeExperiences = getValid(experiences)
  const safePulse = getValid(pulse)

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* ── HERO ── */}
      <div className="hero">
        <div className="hero-badge">
          <div className="live-dot" />
          Live · Week 12 · PTL Streak Active
        </div>
        <h1>Product<br /><em>Thinking</em> Lab</h1>
        <p className="hero-sub">
          Weekly product breakdowns, systems-first PM thinking, live experiences, and reusable PM
          frameworks — built for aspiring PMs who think in systems.
        </p>
        <div className="hero-btns">
          <button className="btn-or" onClick={() => navigate('library')}>Explore Library →</button>
          <button className="btn-ghost" onClick={() => navigate('experiences')}>Join Experience</button>
          <button className="btn-ghost" onClick={() => safePtls[0]?.id && openDetail(safePtls[0].id)}>Latest Drop ✦</button>
        </div>
      </div>

      {/* ── STATS ── */}
      <div className="stats">
        <div className="si"><div className="si-n">{safePtls.length}</div><div className="si-l">PTLs Published</div></div>
        <div className="si"><div className="si-n">Live</div><div className="si-l">Domains Covered</div></div>
        <div className="si"><div className="si-n">{safeExperiences.length}</div><div className="si-l">Live Sessions</div></div>
        <div className="si"><div className="si-n">{safeFrameworks.length}</div><div className="si-l">Frameworks</div></div>
        <div className="si"><div className="si-n">Active</div><div className="si-l">Week Streak</div></div>
      </div>

      {/* ── PULSE PREVIEW ── */}
      <div className="sec-hd">
        <div>
          <div className="sh-tag">Live Activity</div>
          <div className="sh-title">PTL Pulse</div>
        </div>
        <button className="sh-link" onClick={() => navigate('pulse')}>View all →</button>
      </div>
      <div className="nr-wrap">
        <div className="nr-scroll">
          {safePulse.slice(0, 4).map(item => (
            <PulsePrevCard key={item.id} item={item} openDetail={openDetail} navigate={navigate} />
          ))}
        </div>
      </div>

      {/* ── LATEST PTL DROPS ── */}
      <div className="sec-hd">
        <div>
          <div className="sh-tag">Featured Case Studies</div>
          <div className="sh-title">Latest PTL Drops</div>
        </div>
        <button className="sh-link" onClick={() => navigate('library')}>Browse library →</button>
      </div>
      <div className="nr-wrap">
        <div className="nr-scroll">
          {safePtls.slice(0, 5).map(ptl => (
            <NRCard key={ptl.id} ptl={ptl} openDetail={openDetail} />
          ))}
        </div>
      </div>

      {/* ── EXPERIENCES PREVIEW ── */}
      <div className="sec-hd">
        <div>
          <div className="sh-tag">Live Sessions</div>
          <div className="sh-title">Upcoming Experiences</div>
        </div>
        <button className="sh-link" onClick={() => navigate('experiences')}>See all →</button>
      </div>
      <div className="exp-row-home">
        {safeExperiences.slice(0, 2).map((exp, i) => (
          <ExpCard key={i} exp={exp} />
        ))}
      </div>

      {/* ── FRAMEWORKS PREVIEW ── */}
      <div className="sec-hd">
        <div>
          <div className="sh-tag">PM Toolkit</div>
          <div className="sh-title">Frameworks</div>
        </div>
        <button className="sh-link" onClick={() => navigate('frameworks')}>Explore all →</button>
      </div>
      <div className="fw-row">
        {safeFrameworks.slice(0, 4).map(f => (
          <div key={f.id} className="fw-card" onClick={() => openFW(f.id)}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{f.icon}</div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 5 }}>{f.title}</div>
            <div style={{ fontSize: 12, color: 'var(--tx2)', lineHeight: 1.55, marginBottom: 8 }}>
              {f.desc.substring(0, 75)}…
            </div>
            <span className="chip ch-or">{f.tag}</span>
          </div>
        ))}
      </div>

      <div className="home-spacer" />
    </div>
  )
}
