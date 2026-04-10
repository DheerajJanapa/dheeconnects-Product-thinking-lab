import { useState } from 'react'
import './Pulse.css'
import ContentEngine from '../../components/ContentRenderer/ContentRenderer'

// Helper: safely get valid items
function getValid(arr) {
  if (!Array.isArray(arr)) return []
  return arr.filter(item => {
    const isValid = item && item.title
    if (!isValid && item) console.warn('Skipping malformed Pulse row:', item)
    return isValid
  })
}

const CATS = ['All', 'New PTL Drop', 'Session Announced', 'YouTube Release', 'Community Poll', 'Framework Released', 'Podcast Clip', 'Session Replay', 'Top Insight']

// Poll card with voting
function PollCard({ d }) {
  const [voted, setVoted] = useState(false)
  const [pcts, setPcts] = useState(d.opts.map(o => o.pct))

  function castVote(idx) {
    if (voted) return
    setVoted(true)
    setPcts(d.opts.map(o => o.pct))
  }

  return (
    <div className="pf-card" style={{ '--accent-c': d.color }}>
      <div className="pf-top">
        <div className="pf-icon-wrap" style={{ background: d.bg }}>{d.icon}</div>
        <div className="pf-cat-lbl" style={{ color: d.color }}>{d.cat}</div>
        <div className="pf-time">{d.time}</div>
      </div>
      <div className="pf-title">{d.title}</div>
      <div className="pf-sub">{d.sub}</div>
      <div className="poll-options">
        {d.opts.map((opt, i) => (
          <div
            key={i}
            className={`poll-opt${voted ? '' : ''}`}
            onClick={() => castVote(i)}
            style={voted ? { borderColor: 'var(--or-b)', color: 'var(--or)' } : {}}
          >
            <div className="poll-bar" style={{ width: voted ? `${pcts[i]}%` : '0%' }} />
            <span>{opt.label}{voted ? ` (${pcts[i]}%)` : ''}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Featured card (full width)
function FeaturedCard({ d, openDetail }) {
  function handleClick() {
    if (d.ptlId) openDetail(d.ptlId)
  }
  return (
    <div className="pf-card pf-featured" style={{ '--accent-c': d.color }} onClick={handleClick}>
      <div className="pf-feat-icon" style={{ background: d.bg }}>{d.icon}</div>
      <div className="pf-feat-body">
        <div className="pf-top">
          <div className="pf-cat-lbl" style={{ color: d.color }}>{d.cat}</div>
          {d.isLive && (
            <div className="live-badge"><div className="ldot" />LIVE NOW</div>
          )}
          <div className="pf-time">{d.time}</div>
        </div>
        <div className="pf-title">{d.title}</div>
        <div className="pf-sub">{d.sub || d.summary}</div>
        
        {/* Live dynamic Section rendering */}
        {d.content && Array.isArray(d.content) && d.content.length > 0 && (
          <div style={{ marginTop: 24, marginBottom: 20, borderTop: '1px solid var(--b2)', paddingTop: 10 }}>
            {d.content.map(s => (
              <ContentEngine key={s.id || Math.random()} section={s} tc={{ c: d.color, bg: 'var(--b1)' }} />
            ))}
          </div>
        )}

        <div className="pf-actions">
          <button className="pf-cta">{d.cta} →</button>
          <div className="pf-sep" />
          <button className="pf-save" onClick={e => e.stopPropagation()}>Save for later</button>
        </div>
      </div>
    </div>
  )
}

// Standard card
function PulseCard({ d, openDetail, navigate }) {
  function handleClick() {
    if (d.ptlId) openDetail(d.ptlId)
    else if (d.fwId) navigate('frameworks')
    else if (d.expTab) navigate('experiences')
  }
  return (
    <div className="pf-card" style={{ '--accent-c': d.color }} onClick={handleClick}>
      <div className="pf-top">
        <div className="pf-icon-wrap" style={{ background: d.bg }}>{d.icon}</div>
        <div className="pf-cat-lbl" style={{ color: d.color }}>{d.cat}</div>
        {d.isLive && <div className="live-badge"><div className="ldot" />LIVE</div>}
        <div className="pf-time">{d.time}</div>
      </div>
      <div className="pf-title">{d.title}</div>
      <div className="pf-sub">{d.sub || d.summary}</div>

      {/* Live dynamic Section rendering */}
      {d.content && Array.isArray(d.content) && d.content.length > 0 && (
        <div style={{ marginTop: 24, marginBottom: 20, borderTop: '1px solid var(--b2)', paddingTop: 10 }}>
          {d.content.map(s => (
            <ContentEngine key={s.id || Math.random()} section={s} tc={{ c: d.color, bg: 'var(--b1)' }} />
          ))}
        </div>
      )}

      <div className="pf-actions">
        <button className="pf-cta">{d.cta} →</button>
        <div className="pf-sep" />
        <button className="pf-save" onClick={e => e.stopPropagation()}>Save</button>
      </div>
    </div>
  )
}

export default function Pulse({ openDetail, navigate, livePulse = [] }) {
  const [activeCat, setActiveCat] = useState('All')

  // Merge live DB pulse updates and map them to match expected format
  const safePulse = getValid(livePulse)
  const ALL = safePulse.map(p => ({
    ...p,
    cat: p.type || 'Community Poll', // default or DB type
    color: 'var(--bl)',
    bg: 'var(--bl-d)',
    cta: 'View',
    time: 'Just now'
  }))

  const filtered = activeCat === 'All' ? ALL : ALL.filter(d => d.cat === activeCat)

  return (
    <div className="pulse-pg">
      {/* Header */}
      <div className="pulse-hdr">
        <div className="pulse-hdr-left">
          <div className="pulse-hdr-tag">Live Activity Stream</div>
          <h2>PTL Pulse</h2>
          <p>Everything happening in the DheeConnects ecosystem.</p>
        </div>
        <div className="pulse-cats">
          {CATS.map(cat => (
            <button
              key={cat}
              className={`p-cat-btn${activeCat === cat ? ' active' : ''}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="pulse-cols">
        {filtered.map(d => {
          if (d.featured) return <FeaturedCard key={d.id} d={d} openDetail={openDetail} />
          if (d.isPoll)   return <PollCard     key={d.id} d={d} />
          return <PulseCard key={d.id} d={d} openDetail={openDetail} navigate={navigate} />
        })}
      </div>
    </div>
  )
}
