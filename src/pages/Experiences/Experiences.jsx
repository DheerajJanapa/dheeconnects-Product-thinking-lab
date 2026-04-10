import { useState } from 'react'
import './Experiences.css'
import ContentEngine from '../../components/ContentRenderer/ContentRenderer'

// Helper: safely get valid items
function getValid(arr) {
  if (!Array.isArray(arr)) return []
  return arr.filter(item => {
    const isValid = item && item.title
    if (!isValid && item) console.warn('Skipping malformed Experience row:', item)
    return isValid
  })
}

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
      <div style={{ fontSize: 13, color: 'var(--tx2)', lineHeight: 1.6, marginBottom: 10 }}>{exp.desc || exp.summary}</div>
      
      {/* Live dynamic Section rendering */}
      {exp.content && Array.isArray(exp.content) && exp.content.length > 0 && (
        <div style={{ marginTop: 24, marginBottom: 20, borderTop: '1px solid var(--b2)', paddingTop: 10 }}>
          {exp.content.map(s => (
            <ContentEngine key={s.id || Math.random()} section={s} tc={{ c: 'var(--or)', bg: 'var(--b1)' }} />
          ))}
        </div>
      )}

      {exp.total && (
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 11, color: 'var(--tx3)' }}>
          <span>{exp.seats} seats left</span>
          <div className="seats-bar"><div className="seats-fill" style={{ width: `${pct}%` }} /></div>
          <span>{exp.total} total</span>
        </div>
      )}
      <button className="ec-btn" style={{marginTop: 15}}>{exp.cta || 'Register Now'}</button>
    </div>
  )
}

function PastCard({ s }) {
  return (
    <div className="past-card">
      <div className="past-date">{s.date} · {s.dur}</div>
      <div className="past-title">{s.title}</div>
      <div className="past-key">{s.key}</div>
      <div style={{ fontSize: 11, color: 'var(--tx3)' }}>{s.att} attendees</div>
      {s.replay
        ? (
          <button className="replay-btn">
            <span className="replay-icon">▶</span>
            <div>
              <div className="replay-label">Watch Replay</div>
              <div className="replay-sub">Full session recording</div>
            </div>
          </button>
        )
        : <div className="no-replay">Replay not recorded for this session</div>
      }
    </div>
  )
}

function ReplayCard({ s }) {
  return (
    <div className="past-card">
      <div style={{ fontSize: 10, color: 'var(--gn)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: 5 }}>● Replay Available</div>
      <div className="past-title">{s.title}</div>
      <div className="past-key">{s.key}</div>
      <button className="replay-btn">
        <span style={{ fontSize: 20 }}>▶</span>
        <div>
          <div className="replay-label">Watch Full Session</div>
          <div className="replay-sub">{s.dur} · {s.att} original attendees</div>
        </div>
      </button>
    </div>
  )
}

const TABS = ['upcoming', 'past', 'replays', 'resources']

export default function Experiences({ liveExperiences = [] }) {
  const [activeTab, setActiveTab] = useState('upcoming')
  const ALL = getValid(liveExperiences).map(e => ({...e, mode: e.mode || 'online'}))

  return (
    <div className="exp-pg">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div className="exp-pg-tag">Live Sessions &amp; Events</div>
        <div className="exp-pg-title">Experiences</div>
        <div className="exp-pg-sub">Join live product teardowns, workshops, and community sessions.</div>
      </div>

      {/* Tabs */}
      <div className="exp-tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`exp-tab${activeTab === tab ? ' active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'upcoming' ? 'Upcoming'
             : tab === 'past'   ? 'Past Sessions'
             : tab === 'replays'? 'Replays'
             : 'Resources'}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'upcoming' && (
        <div className="exp-row-home" style={{ padding: 0 }}>
          {ALL.length > 0 ? ALL.map((exp, i) => <ExpCard key={i} exp={exp} />) : <div className="resources-text">No upcoming sessions.</div>}
        </div>
      )}

      {activeTab === 'past' && (
        <div className="past-grid">
          <div className="resources-text">No past sessions available yet.</div>
        </div>
      )}

      {activeTab === 'replays' && (
        <div className="past-grid">
          <div className="resources-text">No replays currently recorded.</div>
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="resources-text">
          Session slides, templates, and worksheets are linked here after each event.
        </div>
      )}
    </div>
  )
}
