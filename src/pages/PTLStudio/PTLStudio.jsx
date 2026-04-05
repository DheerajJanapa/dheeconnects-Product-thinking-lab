import { useState } from 'react'
import './PTLStudio.css'
import PTLForm from './forms/PTLForm'
import FrameworkForm from './forms/FrameworkForm'
import ExperienceForm from './forms/ExperienceForm'
import PulseForm from './forms/PulseForm'

export default function PTLStudio() {
  const [activeTab, setActiveTab] = useState('ptl')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [passcode, setPasscode] = useState('')
  const [error, setError] = useState('')

  const handleUnlock = (e) => {
    e.preventDefault()
    if (passcode === import.meta.env.VITE_STUDIO_PASSCODE?.trim()) {
      setIsUnlocked(true)
      setError('')
    } else {
      setError('Incorrect passcode')
      setPasscode('')
    }
  }

  if (!isUnlocked) {
    return (
      <div className="ps-lock-wrap">
        <div className="ps-lock-box">
          <div className="ps-logo" style={{ justifyContent: 'center', marginBottom: 20 }}>
            <span className="ps-l-icon">✦</span> PTL Studio
          </div>
          <div style={{ color: 'var(--tx2)', fontSize: 13, textAlign: 'center', marginBottom: 24, lineHeight: 1.5 }}>
            Restricted access.<br/>Please enter your studio passcode.
          </div>
          <form onSubmit={handleUnlock}>
            <input 
              type="password" 
              className="ps-input" 
              placeholder="Enter passcode..."
              value={passcode}
              onChange={e => { setPasscode(e.target.value); setError(''); }}
              autoFocus
              style={{ marginBottom: 16, textAlign: 'center', letterSpacing: 2 }}
            />
            {error && <div className="ps-msg error" style={{ textAlign: 'center', marginBottom: 16 }}>{error}</div>}
            <button type="submit" className="btn-publish" style={{ width: '100%' }}>
              Unlock Studio
            </button>
          </form>
          <a href="/" className="ps-back" style={{ display: 'block', textAlign: 'center', marginTop: 20 }}>
            ← Back to Live Site
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="ps-layout">
      {/* Sidebar */}
      <div className="ps-sidebar">
        <div className="ps-logo">
          <span className="ps-l-icon">✦</span> PTL Studio
        </div>
        
        <div className="ps-menu">
          <div className="ps-m-label">Content Types</div>
          <button className={`ps-tab ${activeTab === 'ptl' ? 'active' : ''}`} onClick={() => setActiveTab('ptl')}>
            PTL Breakdown
          </button>
          <button className={`ps-tab ${activeTab === 'framework' ? 'active' : ''}`} onClick={() => setActiveTab('framework')}>
            Framework
          </button>
          <button className={`ps-tab ${activeTab === 'experience' ? 'active' : ''}`} onClick={() => setActiveTab('experience')}>
            Experience
          </button>
          <button className={`ps-tab ${activeTab === 'pulse' ? 'active' : ''}`} onClick={() => setActiveTab('pulse')}>
            Pulse Update
          </button>
        </div>
        
        <div className="ps-bottom">
          <a href="/" className="ps-back">← Back to Live Site</a>
        </div>
      </div>

      {/* Main Form Area */}
      <div className="ps-main">
        <div className="ps-content">
          {activeTab === 'ptl' && <PTLForm />}
          {activeTab === 'framework' && <FrameworkForm />}
          {activeTab === 'experience' && <ExperienceForm />}
          {activeTab === 'pulse' && <PulseForm />}
        </div>
      </div>
    </div>
  )
}
