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
import Footer from './components/Footer/Footer'
import { ContentAPI } from './services/api'

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    return window.location.pathname === '/ptl-studio' ? 'ptl-studio' : 'home'
  })
  const [theme, setTheme]         = useState('dark')
  const [searchQ, setSearchQ]     = useState('')
  const [selectedPTL, setSelectedPTL] = useState(null)
  const [selectedFW, setSelectedFW]   = useState(null)
  const [prevDetailPage, setPrevDetailPage] = useState('library')
  const [prevFWPage, setPrevFWPage]         = useState('frameworks')
  const [pbarWidth, setPbarWidth] = useState(0)

  // Live data from Supabase — start empty, no static fallback
  const [PTLS, setPTLS]                   = useState([])
  const [FRAMEWORKS, setFRAMEWORKS]       = useState([])
  const [liveExperiences, setLiveExperiences] = useState([])
  const [livePulse, setLivePulse]         = useState([])

  const prevPageRef = useRef('home')

  // Load all live data from Supabase on mount
  useEffect(() => {
    async function loadData() {
      try {
        const [livePtls, liveFWs, liveExps, livePuls] = await Promise.all([
          ContentAPI.getPTLs(),
          ContentAPI.getFrameworks(),
          ContentAPI.getExperiences(),
          ContentAPI.getPulseUpdates(),
        ])

        // Map taxonomy join objects to flat strings for legacy UI compatibility
        const mappedPtls = livePtls.map(p => ({
          ...p,
          lL:   p.lens?.name   || '',
          dL:   p.domain?.name || '',
          type: p.type?.name   || '',
          sections: Array.isArray(p.content) ? p.content : [],
        }))

        setPTLS(mappedPtls)
        setFRAMEWORKS(liveFWs)
        setLiveExperiences(liveExps)
        setLivePulse(livePuls)
      } catch (e) {
        console.warn('Supabase load error:', e.message)
      }
    }
    loadData()
  }, [])

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Scroll progress bar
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
    if (page === 'ptl-studio') { setActivePage('ptl-studio'); return }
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

  function goBackDetail() { setActivePage(prevDetailPage) }

  function openFW(id) {
    const fw = FRAMEWORKS.find(f => f.id === id)
    if (!fw) return
    setPrevFWPage(activePage)
    setSelectedFW(fw)
    setActivePage('fw-detail')
  }

  function goBackFW() { setActivePage(prevFWPage) }

  function openLatest() {
    if (PTLS.length > 0) openDetail(PTLS[0].id)
  }

  function doSearch(val) {
    setSearchQ(val)
    setActivePage('library')
  }

  function toggleTheme() { setTheme(t => (t === 'dark' ? 'light' : 'dark')) }

  const navProps  = { activePage, navigate, openLatest, doSearch, searchQ, setSearchQ, toggleTheme, theme }
  const pageProps = { navigate, openDetail, openFW, doSearch }

  return (
    <>
      {activePage === 'ptl-studio' ? (
        <PTLStudio />
      ) : (
        <>
          <div className="pbar" style={{ width: `${pbarWidth}%` }} />
          <Navbar {...navProps} navigate={navigate} />

          {activePage === 'home'        && <Home {...pageProps} ptls={PTLS} frameworks={FRAMEWORKS} experiences={liveExperiences} pulse={livePulse} />}
          {activePage === 'library'     && <Library {...pageProps} searchQ={searchQ} ptls={PTLS} />}
          {activePage === 'detail'      && selectedPTL && (
            <PTLDetail ptl={selectedPTL} openDetail={openDetail} goBack={goBackDetail} totalPTLs={PTLS.length} />
          )}
          {activePage === 'pulse'       && <Pulse {...pageProps} livePulse={livePulse} />}
          {activePage === 'experiences' && <Experiences {...pageProps} liveExperiences={liveExperiences} />}
          {activePage === 'frameworks'  && <Frameworks {...pageProps} frameworks={FRAMEWORKS} />}
          {activePage === 'fw-detail'   && selectedFW && (
            <FrameworkDetail fw={selectedFW} goBack={goBackFW} doSearch={doSearch} navigate={navigate} />
          )}
        </>
      )}
    </>
  )
}
