import { useState, useEffect } from 'react'
import './Library.css'

// Helper: safely get valid items
function getValid(arr) {
  if (!Array.isArray(arr)) return []
  return arr.filter(item => {
    const isValid = item && item.title
    if (!isValid && item) console.warn('Skipping malformed Library row:', item)
    return isValid
  })
}

function slugify(str) {
  return (str || '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

const TYPE_COLORS = {
  'growth-strategy': { c: 'var(--or)', bg: 'var(--or-d)', label: 'Growth Strategy' },
  'system-pm':       { c: 'var(--bl)', bg: 'var(--bl-d)', label: 'System PM' },
  'marketplace':     { c: 'var(--gn)', bg: 'var(--gn-d)', label: 'Marketplace' },
  'ai-use-case':     { c: 'var(--pu)', bg: 'var(--pu-d)', label: 'AI Use Case' },
  'breakdown':       { c: 'var(--re)', bg: 'var(--re-d)', label: 'Product Breakdown' },
  'guessmetrics':    { c: 'var(--or)', bg: 'var(--or-d)', label: 'Guessmetrics' },
}
function diffColor(d) {
  return d === 'advanced' ? 'var(--bl)' : d === 'intermediate' ? 'var(--or)' : 'var(--gn)'
}

// PTL Card
function PTLCard({ ptl, openDetail }) {
  const tc = TYPE_COLORS[ptl.type] || TYPE_COLORS['breakdown']
  const formattedNum = ptl.ptl_number ? String(ptl.ptl_number).padStart(2, '0') : (ptl.num ? String(ptl.num).padStart(2, '0') : '')
  const displayNum = formattedNum ? `PTL${formattedNum}` : ''

  return (
    <div className="ptl-card" onClick={() => openDetail(ptl.id)}>
      <div className="ptlc-thumb" style={{ background: `linear-gradient(140deg,${tc.bg},var(--bg2))` }}>
        {ptl.cover_image ? (
          <img src={ptl.cover_image} alt="" className="ptlc-cover-img" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} />
        ) : (
          <span style={{ opacity: 0.2, fontSize: 42, fontFamily: "'Syne',sans-serif", position: 'relative', zIndex: 1 }}>{ptl.icon}</span>
        )}
        {displayNum && <div className="ptlc-num" style={{ zIndex: 2 }}>{displayNum}</div>}
        {ptl.badge && <div className={`card-badge b-${ptl.badge}`} style={{ zIndex: 2 }}>{ptl.badge}</div>}
      </div>
      <div className="ptlc-body">
        <div className="ptlc-n">{ptl.dL.toUpperCase()}</div>
        <div className="ptlc-title">{ptl.title}</div>
        <div className="ptlc-type-banner" style={{ background: tc.bg, color: tc.c }}>{tc.label}</div>
        <div className="ptlc-insight">{ptl.summary || ptl.insight}</div>
        <div className="ptlc-chips">
          <span className="chip ch-or">{ptl.lL}</span>
          <span className="chip ch-bl">{ptl.rt}</span>
        </div>
        <div className="ptlc-meta">
          <span>{ptl.date}</span>
          <span style={{ color: diffColor(ptl.diff), fontWeight: 600 }}>{ptl.diff}</span>
        </div>
      </div>
    </div>
  )
}

// Sidebar filter button
function FC({ active, onClick, children }) {
  return (
    <button className={`fc${active ? ' sel' : ''}`} onClick={onClick}>
      {children}
    </button>
  )
}

const DOMAIN_FILTERS = [
  { val: 'all',            label: 'All',             color: 'var(--or)' },
  { val: 'social-media',   label: 'Social Media',    color: 'var(--bl)' },
  { val: 'quick-commerce', label: 'Quick Commerce',  color: 'var(--bl)' },
  { val: 'food-delivery',  label: 'Food Delivery',   color: 'var(--or)' },
  { val: 'mobility',       label: 'Mobility',        color: 'var(--gn)' },
  { val: 'creator-economy',label: 'Creator Economy', color: 'var(--gn)' },
  { val: 'ai',             label: 'AI Products',     color: 'var(--bl)' },
  { val: 'fintech',        label: 'Fintech',         color: 'var(--or)' },
]
const LENS_FILTERS = [
  { val: 'all',            label: 'All' },
  { val: 'growth',         label: 'Growth' },
  { val: 'metrics',        label: 'Metrics' },
  { val: 'systems',        label: 'Systems' },
  { val: 'psychology',     label: 'Psychology' },
  { val: 'unit-economics', label: 'Unit Economics' },
  { val: 'ai',             label: 'AI' },
]
const TYPE_FILTERS = [
  { val: 'all',             label: 'All' },
  { val: 'growth-strategy', label: 'Growth Strategy' },
  { val: 'system-pm',       label: 'System PM' },
  { val: 'guessmetrics',    label: 'Guessmetrics' },
  { val: 'breakdown',       label: 'Breakdown' },
  { val: 'marketplace',     label: 'Marketplace' },
  { val: 'ai-use-case',     label: 'AI Use Case' },
]
const DIFF_FILTERS = [
  { val: 'all',          label: 'All',          color: 'var(--or)' },
  { val: 'beginner',     label: 'Beginner',     color: 'var(--gn)' },
  { val: 'intermediate', label: 'Intermediate', color: 'var(--or)' },
  { val: 'advanced',     label: 'Advanced',     color: 'var(--bl)' },
]

export default function Library({ openDetail, searchQ: externalSearch, ptls = [] }) {
  const safePtls = getValid(ptls)
  const [filters, setFilters] = useState({ domain: 'all', lens: 'all', type: 'all', diff: 'all' })
  const [libTab, setLibTab]   = useState('latest')
  const [sortMode, setSortMode] = useState('default')
  const [localSearch, setLocalSearch] = useState('')

  // Sync external search (from navbar)
  useEffect(() => {
    if (externalSearch !== undefined) setLocalSearch(externalSearch)
  }, [externalSearch])

  const searchVal = localSearch

  function setFilter(key, val) {
    setFilters(prev => ({ ...prev, [key]: val }))
  }

  function getFiltered() {
    let list = [...safePtls]
    if (filters.domain !== 'all') list = list.filter(p => slugify(p.dL) === filters.domain)
    if (filters.lens   !== 'all') list = list.filter(p => slugify(p.lL) === filters.lens)
    if (filters.type   !== 'all') list = list.filter(p => slugify(p.type) === filters.type || slugify(p.type?.name) === filters.type)
    if (filters.diff   !== 'all') list = list.filter(p => slugify(p.diff) === filters.diff || (p.difficulty && slugify(p.difficulty) === filters.diff))
    if (libTab === 'featured') list = list.filter(p => p.badge === 'featured')
    if (libTab === 'trending') list = list.filter(p => p.badge === 'popular' || p.badge === 'new')
    if (searchVal) {
      const q = searchVal.toLowerCase()
      list = list.filter(p =>
        (p.title || '').toLowerCase().includes(q) ||
        (p.summary || p.insight || '').toLowerCase().includes(q) ||
        (p.dL || '').toLowerCase().includes(q) ||
        (p.lL || '').toLowerCase().includes(q)
      )
    }
    const order = ['beginner', 'intermediate', 'advanced']
    if (sortMode === 'beginner') list.sort((a, b) => order.indexOf(a.diff) - order.indexOf(b.diff))
    if (sortMode === 'advanced') list.sort((a, b) => order.indexOf(b.diff) - order.indexOf(a.diff))
    return list
  }

  const filtered = getFiltered()

  return (
    <div className="lib-layout">
      {/* ── SIDEBAR ── */}
      <aside className="lib-sb">
        {/* Domain */}
        <div className="fsg">
          <div className="fsg-t">Domain</div>
          {DOMAIN_FILTERS.map(f => (
            <FC key={f.val} active={filters.domain === f.val} onClick={() => setFilter('domain', f.val)}>
              {f.color && <span className="fdot" style={{ background: f.color }} />}
              {f.label}
            </FC>
          ))}
        </div>
        {/* Lens */}
        <div className="fsg">
          <div className="fsg-t">Lens</div>
          {LENS_FILTERS.map(f => (
            <FC key={f.val} active={filters.lens === f.val} onClick={() => setFilter('lens', f.val)}>
              {f.val === 'all' && <span className="fdot" style={{ background: 'var(--or)' }} />}
              {f.label}
            </FC>
          ))}
        </div>
        {/* Type */}
        <div className="fsg">
          <div className="fsg-t">Type</div>
          {TYPE_FILTERS.map(f => (
            <FC key={f.val} active={filters.type === f.val} onClick={() => setFilter('type', f.val)}>
              {f.val === 'all' && <span className="fdot" style={{ background: 'var(--or)' }} />}
              {f.label}
            </FC>
          ))}
        </div>
        {/* Difficulty */}
        <div className="fsg">
          <div className="fsg-t">Difficulty</div>
          {DIFF_FILTERS.map(f => (
            <FC key={f.val} active={filters.diff === f.val} onClick={() => setFilter('diff', f.val)}>
              {f.color && <span className="fdot" style={{ background: f.color }} />}
              {f.label}
            </FC>
          ))}
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="lib-main">
        {/* Mobile domain chips */}
        <div className="mob-chips">
          {DOMAIN_FILTERS.map(f => (
            <div
              key={f.val}
              className={`mob-chip${filters.domain === f.val ? ' sel' : ''}`}
              onClick={() => setFilter('domain', f.val)}
            >
              {f.label}
            </div>
          ))}
        </div>

        {/* Top bar */}
        <div className="lib-topbar">
          <div className="lib-srch">
            <span style={{ color: 'var(--tx3)', fontSize: 15 }}>⌕</span>
            <input
              type="text"
              placeholder="Search PTLs…"
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
            />
          </div>
          {['latest', 'featured', 'trending'].map(tab => (
            <button
              key={tab}
              className={`lib-tab${libTab === tab ? ' active' : ''}`}
              onClick={() => setLibTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
          <select className="sort-sel" value={sortMode} onChange={e => setSortMode(e.target.value)}>
            <option value="default">Sort</option>
            <option value="beginner">Beginner First</option>
            <option value="advanced">Advanced First</option>
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <span className="lib-heading">PTL Library</span>
            {' '}
            <span className="lib-count">({filtered.length})</span>
          </div>
        </div>

        <div className="lib-grid">
          {filtered.length > 0
            ? filtered.map(ptl => <PTLCard key={ptl.id} ptl={ptl} openDetail={openDetail} />)
            : <div className="lib-empty">No PTLs match your filters.</div>
          }
        </div>
      </main>
    </div>
  )
}
