import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Library from './pages/Library/Library'
import PTLDetail from './pages/PTLDetail/PTLDetail'
import Pulse from './pages/Pulse/Pulse'
import Experiences from './pages/Experiences/Experiences'
import Frameworks from './pages/Frameworks/Frameworks'
import FrameworkDetail from './pages/FrameworkDetail/FrameworkDetail'
import { PTLS } from './data/ptls'
import { FRAMEWORKS } from './data/frameworks'

export default function App() {
  const [activePage, setActivePage] = useState('home')
  const [theme, setTheme] = useState('dark')
  const [searchQ, setSearchQ] = useState('')
  const [selectedPTL, setSelectedPTL] = useState(null)
  const [selectedFW, setSelectedFW] = useState(null)
  const [prevDetailPage, setPrevDetailPage] = useState('library')
  const [prevFWPage, setPrevFWPage] = useState('frameworks')
  const [pbarWidth, setPbarWidth] = useState(0)
  const prevPageRef = useRef('home')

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
      {/* Progress bar */}
      <div className="pbar" style={{ width: `${pbarWidth}%` }} />

      {/* Navbar */}
      <Navbar {...navProps} />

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
        <Pulse {...pageProps} />
      )}
      {activePage === 'experiences' && (
        <Experiences {...pageProps} />
      )}
      {activePage === 'frameworks' && (
        <Frameworks {...pageProps} />
      )}
      {activePage === 'fw-detail' && selectedFW && (
        <FrameworkDetail fw={selectedFW} goBack={goBackFW} doSearch={doSearch} navigate={navigate} />
      )}
    </>
  )
}
