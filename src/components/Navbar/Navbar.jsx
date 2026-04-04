import './Navbar.css'

// NAV_LINKS defines the page navigation structure
const NAV_LINKS = [
  { label: 'Home',        page: 'home' },
  { label: 'Library',     page: 'library' },
  { label: 'PTL Pulse',   page: 'pulse' },
  { label: 'Experiences', page: 'experiences' },
  { label: 'Frameworks',  page: 'frameworks' },
]

export default function Navbar({ activePage, navigate, openLatest, doSearch, searchQ, setSearchQ, toggleTheme, theme }) {
  // Determine active nav index — detail pages highlight their source
  const activeMap = { home: 0, library: 1, detail: 1, pulse: 2, experiences: 3, frameworks: 4, 'fw-detail': 4 }
  const activeIdx = activeMap[activePage] ?? -1

  return (
    <nav>
      {/* ── LOGO AREA ── 
          Replace the SVG below with <img src="/logo.png" alt="DheeConnects" /> when official logo is ready.
          The .n-logo-svg class controls the 34x34 slot size. */}
      <button className="n-logo" onClick={() => navigate('home')}>
        <svg className="n-logo-svg" viewBox="0 0 36 36" fill="none">
          <line x1="8"  y1="33" x2="28" y2="33" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="18" y1="33" x2="18" y2="30" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="18" y1="30" x2="9"  y2="17" stroke="#8896b0" strokeWidth="2"   strokeLinecap="round"/>
          <line x1="18" y1="30" x2="14" y2="11" stroke="#8896b0" strokeWidth="2"   strokeLinecap="round"/>
          <line x1="18" y1="30" x2="18" y2="5"  stroke="#8896b0" strokeWidth="2"   strokeLinecap="round"/>
          <line x1="18" y1="30" x2="27" y2="15" stroke="#8896b0" strokeWidth="2"   strokeLinecap="round"/>
          <circle cx="10" cy="20" r="3.5" fill="#f97316"/>
          <circle cx="26" cy="18" r="3.5" fill="#f97316"/>
          <circle cx="18" cy="4"  r="3.5" fill="#38bdf8"/>
          <circle cx="13" cy="13" r="3"   fill="#38bdf8"/>
          <circle cx="25" cy="11" r="2.8" fill="#38bdf8" opacity=".8"/>
        </svg>
        <span className="n-logo-txt">Dhee<span>Connects</span></span>
      </button>

      {/* ── NAV LINKS ── */}
      <div className="n-links">
        {NAV_LINKS.map((link, i) => (
          <button
            key={link.page}
            className={`nl${activeIdx === i ? ' active' : ''}`}
            onClick={() => navigate(link.page)}
          >
            {link.label}
          </button>
        ))}
        <button className="nl-cta" onClick={openLatest}>Latest Drop ✦</button>
      </div>

      {/* ── RIGHT CONTROLS ── */}
      <div className="n-controls">
        <div className="n-search">
          <span className="n-search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search PTLs…"
            value={searchQ}
            onChange={e => doSearch(e.target.value)}
            onClick={() => navigate('library')}
          />
        </div>
        <button className="mode-btn" onClick={toggleTheme}>
          {theme === 'dark' ? '☀' : '🌙'}
        </button>
      </div>
    </nav>
  )
}
