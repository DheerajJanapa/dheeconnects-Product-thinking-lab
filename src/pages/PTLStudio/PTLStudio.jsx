import { useState, useCallback } from 'react'
import './PTLStudio.css'
import PTLForm from './forms/PTLForm'
import FrameworkForm from './forms/FrameworkForm'
import ExperienceForm from './forms/ExperienceForm'
import PulseForm from './forms/PulseForm'
import ContentTable from './sections/ContentTable'
import TaxonomyManager from './sections/TaxonomyManager'
import Toast, { useToast } from '../../components/Toast/Toast'
import { ContentAPI } from '../../services/api'

// ── Content type config ──────────────────────────────────────
const CONTENT_TYPES = [
  { key: 'ptl',        label: 'PTL Breakdown',  icon: '📐', fetchFn: ContentAPI.getPTLs,         deleteFn: ContentAPI.deletePTL         },
  { key: 'framework',  label: 'Framework',       icon: '🧩', fetchFn: ContentAPI.getFrameworks,   deleteFn: ContentAPI.deleteFramework   },
  { key: 'experience', label: 'Experience',      icon: '🎓', fetchFn: ContentAPI.getExperiences,  deleteFn: ContentAPI.deleteExperience  },
  { key: 'pulse',      label: 'Pulse Update',    icon: '💡', fetchFn: ContentAPI.getPulseUpdates, deleteFn: ContentAPI.deletePulseUpdate },
]

// ── Hook: manage a content type's list ───────────────────────
function useContentList(fetchFn) {
  const [items, setItems]     = useState([])
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded]   = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const data = await fetchFn()
      setItems(data)
      setLoaded(true)
    } catch {
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [fetchFn])

  return { items, loading, loaded, load, setItems }
}

// ── PasscodeGate ─────────────────────────────────────────────
function PasscodeGate({ onUnlock }) {
  const [passcode, setPasscode] = useState('')
  const [error, setError]       = useState('')

  const handleUnlock = (e) => {
    e.preventDefault()
    if (passcode === import.meta.env.VITE_STUDIO_PASSCODE?.trim()) {
      onUnlock()
    } else {
      setError('Incorrect passcode')
      setPasscode('')
    }
  }

  return (
    <div className="ps-lock-wrap">
      <div className="ps-lock-box">
        <div className="ps-logo" style={{ justifyContent: 'center', marginBottom: 20 }}>
          <span className="ps-l-icon">✦</span> PTL Studio
        </div>
        <div style={{ color: 'var(--tx2)', fontSize: 13, textAlign: 'center', marginBottom: 24, lineHeight: 1.5 }}>
          Restricted access.<br />Please enter your studio passcode.
        </div>
        <form onSubmit={handleUnlock}>
          <input
            type="password"
            className="ps-input"
            placeholder="Enter passcode..."
            value={passcode}
            onChange={e => { setPasscode(e.target.value); setError('') }}
            autoFocus
            style={{ marginBottom: 16, textAlign: 'center', letterSpacing: 2 }}
          />
          {error && <div className="ps-msg error" style={{ textAlign: 'center', marginBottom: 16 }}>{error}</div>}
          <button type="submit" className="btn-publish" style={{ width: '100%' }}>Unlock Studio</button>
        </form>
        <a href="/" className="ps-back" style={{ display: 'block', textAlign: 'center', marginTop: 20 }}>
          ← Back to Live Site
        </a>
      </div>
    </div>
  )
}

// ── Main Studio ───────────────────────────────────────────────
export default function PTLStudio() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [activeTab, setActiveTab]   = useState('ptl')
  const [activeView, setActiveView] = useState('new')  // 'new' | 'manage'
  const [editingItem, setEditingItem] = useState(null)

  const { toasts, showToast } = useToast()

  // Per-type list state
  const ptlList        = useContentList(ContentAPI.getPTLs)
  const frameworkList  = useContentList(ContentAPI.getFrameworks)
  const experienceList = useContentList(ContentAPI.getExperiences)
  const pulseList      = useContentList(ContentAPI.getPulseUpdates)

  const listMap = {
    ptl: ptlList, framework: frameworkList,
    experience: experienceList, pulse: pulseList,
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setActiveView('new')
    setEditingItem(null)
  }

  const handleViewChange = async (view) => {
    setActiveView(view)
    setEditingItem(null)
    if (view === 'manage' && activeTab !== 'taxonomy') {
      const list = listMap[activeTab]
      if (list && !list.loaded) await list.load()
    }
  }

  // Called after form create/update/delete — refresh the list
  const handleSuccess = async () => {
    setEditingItem(null)
    const list = listMap[activeTab]
    if (list) await list.load()
    if (activeView === 'new') setActiveView('manage')
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setActiveView('new')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    const cfg = CONTENT_TYPES.find(c => c.key === activeTab)
    if (!cfg) return
    await cfg.deleteFn(id)
    const list = listMap[activeTab]
    if (list) {
      list.setItems(prev => prev.filter(i => i.id !== id))
    }
    showToast('Deleted successfully', 'success')
  }

  if (!isUnlocked) return <PasscodeGate onUnlock={() => setIsUnlocked(true)} />

  const currentType = CONTENT_TYPES.find(c => c.key === activeTab)
  const currentList = listMap[activeTab]

  const renderForm = () => {
    const commonProps = { editingItem, onSuccess: handleSuccess, showToast }
    switch (activeTab) {
      case 'ptl':        return <PTLForm       {...commonProps} />
      case 'framework':  return <FrameworkForm  {...commonProps} />
      case 'experience': return <ExperienceForm {...commonProps} />
      case 'pulse':      return <PulseForm      {...commonProps} />
      default:           return null
    }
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
          {CONTENT_TYPES.map(ct => (
            <button
              key={ct.key}
              className={`ps-tab ${activeTab === ct.key ? 'active' : ''}`}
              onClick={() => handleTabChange(ct.key)}
            >
              <span className="ps-tab-icon">{ct.icon}</span>
              {ct.label}
            </button>
          ))}

          <div className="ps-m-label" style={{ marginTop: 24 }}>System</div>
          <button
            className={`ps-tab ${activeTab === 'taxonomy' ? 'active' : ''}`}
            onClick={() => handleTabChange('taxonomy')}
          >
            <span className="ps-tab-icon">🏷</span>
            Taxonomy Manager
          </button>
        </div>

        <div className="ps-bottom">
          <a href="/" className="ps-back">← Back to Live Site</a>
        </div>
      </div>

      {/* Main Area */}
      <div className="ps-main">
        <div className="ps-content">

          {/* Taxonomy Manager */}
          {activeTab === 'taxonomy' ? (
            <TaxonomyManager showToast={showToast} />
          ) : (
            <>
              {/* Sub-tab bar */}
              <div className="ps-subtab-bar">
                <div className="ps-subtabs">
                  <button
                    className={`ps-subtab ${activeView === 'new' ? 'active' : ''}`}
                    onClick={() => handleViewChange('new')}
                  >
                    {editingItem ? '✏ Edit' : '+ New'}
                  </button>
                  <button
                    className={`ps-subtab ${activeView === 'manage' ? 'active' : ''}`}
                    onClick={() => handleViewChange('manage')}
                  >
                    📋 Manage
                    {currentList?.items?.length > 0 && (
                      <span className="ps-subtab-count">{currentList.items.length}</span>
                    )}
                  </button>
                </div>
                <div className="ps-subtab-label">
                  {currentType?.icon} {currentType?.label}
                </div>
              </div>

              {/* Form view */}
              {activeView === 'new' && renderForm()}

              {/* Manage view */}
              {activeView === 'manage' && (
                <div className="ps-manage-wrap">
                  <div className="ps-manage-header">
                    <h2 className="ps-f-title">All {currentType?.label}s</h2>
                    <button
                      className="btn-publish"
                      style={{ padding: '9px 18px', fontSize: 13 }}
                      onClick={() => handleViewChange('new')}
                    >
                      + New
                    </button>
                  </div>
                  <ContentTable
                    items={currentList?.items}
                    loading={currentList?.loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Toast notifications */}
      <Toast toasts={toasts} />
    </div>
  )
}
