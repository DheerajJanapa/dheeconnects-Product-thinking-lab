import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Library from './pages/Library/Library'
import PTLDetail from './pages/PTLDetail/PTLDetail'
import Pulse from './pages/Pulse/Pulse'
import Experiences from './pages/Experiences/Experiences'
import Frameworks from './pages/Frameworks/Frameworks'
import FrameworkDetail from './pages/FrameworkDetail/FrameworkDetail'
import PTLStudio from './pages/PTLStudio/PTLStudio'
import { PTLS as STATIC_PTLS } from './data/ptls'
import { FRAMEWORKS as STATIC_FRAMEWORKS } from './data/frameworks'
import { ContentAPI } from './services/api'

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    return window.location.pathname === '/ptl-studio' ? 'ptl-studio' : 'home'
  })
  const [theme, setTheme] = useState('dark')
  const [searchQ, setSearchQ] = useState('')
  const [selectedPTL, setSelectedPTL] = useState(null)
  const [selectedFW, setSelectedFW] = useState(null)
  const [prevDetailPage, setPrevDetailPage] = useState('library')
  const [prevFWPage, setPrevFWPage] = useState('frameworks')
  const [pbarWidth, setPbarWidth] = useState(0)
  const [PTLS, setPTLS] = useState(STATIC_PTLS)
  const [FRAMEWORKS, setFRAMEWORKS] = useState(STATIC_FRAMEWORKS)
  const [liveExperiences, setLiveExperiences] = useState([])
  const [livePulse, setLivePulse] = useState([])
  
  const prevPageRef = useRef('home')

  // Load live data from Supabase on mount
  useEffect(() => {
    async function loadData() {
      const livePtls = await ContentAPI.getPTLs()
      const liveFWs = await ContentAPI.getFrameworks()
      const liveExps = await ContentAPI.getExperiences()
      const livePuls = await ContentAPI.getPulseUpdates()
      // Map Taxonomy objects to simple strings to preserve existing UI compatibility
      const mappedPtls = livePtls.map(p => ({
        ...p,
        lL: p.lens?.name || 'Strategy',
        dL: p.domain?.name || 'General',
        type: p.type?.name || 'Product Breakdown',
        // Map DB section string/json or fallback to static if empty
        sections: p.content?.length ? p.content : (STATIC_PTLS[0].sections)
      }))
      if (mappedPtls.length > 0) setPTLS(mappedPtls)
      if (liveFWs.length > 0) setFRAMEWORKS(liveFWs)
      if (liveExps.length > 0) setLiveExperiences(liveExps)
      if (livePuls.length > 0) setLivePulse(livePuls)
    }
    loadData()
  }, [])

  // Apply theme to <html> element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Scroll progress bar — only on detail pages
  useEffect(() => {
    const handleScroll = () => {
      if (activePage === 'detail' || activePage === 'fw-detail') {
        const h = document.documentElement.scrollHeight - window.innerHeight
        setPbarWidth(h > 0 ? (window.scrollY / h) * 100 : 0)
      } else {
        setPbarWidth(0)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [activePage])

  // Reset scroll on page change
  useEffect(() => {
    window.scrollTo(0, 0)
    setPbarWidth(0)
  }, [activePage])

  function navigate(page) {
    if (page === 'ptl-studio') {
      setActivePage('ptl-studio')
      return
    }
    prevPageRef.current = activePage
    setActivePage(page)
  }

  function openDetail(id) {
    const ptl = PTLS.find(p => p.id === id)
    if (!ptl) return
    setPrevDetailPage(activePage)
    setSelectedPTL(ptl)
    setActivePage('detail')
  }

  function goBackDetail() {
    setActivePage(prevDetailPage)
  }

  function openFW(id) {
    const fw = FRAMEWORKS.find(f => f.id === id)
    if (!fw) return
    setPrevFWPage(activePage)
    setSelectedFW(fw)
    setActivePage('fw-detail')
  }

  function goBackFW() {
    setActivePage(prevFWPage)
  }

  function openLatest() {
    openDetail(PTLS[0].id)
  }

  function doSearch(val) {
    setSearchQ(val)
    setActivePage('library')
  }

  function toggleTheme() {
    setTheme(t => (t === 'dark' ? 'light' : 'dark'))
  }

  // Shared props passed to child pages
  const navProps = { activePage, navigate, openLatest, doSearch, searchQ, setSearchQ, toggleTheme, theme }
  const pageProps = { navigate, openDetail, openFW, doSearch }

  return (
    <>
      {/* Render Studio OR Public App */}
      {activePage === 'ptl-studio' ? (
        <PTLStudio />
      ) : (
        <>
          {/* Progress bar */}
          <div className="pbar" style={{ width: `${pbarWidth}%` }} />
          
          {/* Navbar */}
          <Navbar {...navProps} navigate={navigate} />

          {/* Pages */}
      {activePage === 'home' && (
        <Home {...pageProps} />
      )}
      {activePage === 'library' && (
        <Library {...pageProps} searchQ={searchQ} />
      )}
      {activePage === 'detail' && selectedPTL && (
        <PTLDetail ptl={selectedPTL} openDetail={openDetail} goBack={goBackDetail} totalPTLs={PTLS.length} />
      )}
      {activePage === 'pulse' && (
        <Pulse {...pageProps} livePulse={livePulse} />
      )}
      {activePage === 'experiences' && (
        <Experiences {...pageProps} liveExperiences={liveExperiences} />
      )}
      {activePage === 'frameworks' && (
        <Frameworks {...pageProps} />
      )}
      {activePage === 'fw-detail' && selectedFW && (
        <FrameworkDetail fw={selectedFW} goBack={goBackFW} doSearch={doSearch} navigate={navigate} />
      )}
        </>
      )}
    </>
  )
}
