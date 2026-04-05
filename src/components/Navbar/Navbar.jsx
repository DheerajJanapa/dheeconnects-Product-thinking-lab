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
      {/* ── OFFICIAL LOGO ── public/DheeConnects.jpg
          To swap in future: replace src with new asset path. */}
      <button className="n-logo" onClick={() => navigate('home')}>
        <div className="n-logo-wrap">
          <img
            src="/DheeConnects.jpg"
            alt="DheeConnects"
            className="n-logo-img"
          />
        </div>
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
