import { useState, useEffect } from 'react'
import { TaxonomyAPI } from '../../../services/api'

const TAXONOMY_CONFIG = [
  { key: 'domain', label: 'Domains', api: TaxonomyAPI.getDomains, add: TaxonomyAPI.addDomain, update: TaxonomyAPI.updateDomain, del: TaxonomyAPI.deleteDomain },
  { key: 'lens',   label: 'Lenses',  api: TaxonomyAPI.getLenses,  add: TaxonomyAPI.addLens,  update: TaxonomyAPI.updateLens,  del: TaxonomyAPI.deleteLens  },
  { key: 'type',   label: 'Types',   api: TaxonomyAPI.getTypes,   add: TaxonomyAPI.addType,  update: TaxonomyAPI.updateType,  del: TaxonomyAPI.deleteType  },
]

function TaxonomySection({ config, showToast }) {
  const [items, setItems]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [addVal, setAddVal]     = useState('')
  const [adding, setAdding]     = useState(false)
  const [editId, setEditId]     = useState(null)
  const [editVal, setEditVal]   = useState('')
  const [confirmId, setConfirmId] = useState(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await config.api()
      setItems(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleAdd() {
    if (!addVal.trim()) return
    setAdding(true)
    try {
      const inserted = await config.add(addVal)
      setItems(prev => [...prev, inserted].sort((a, b) => a.name.localeCompare(b.name)))
      setAddVal('')
      showToast(`${config.label.slice(0, -1)} "${inserted.name}" added`, 'success')
    } catch (e) {
      showToast(`Failed to add: ${e.message}`, 'error')
    } finally {
      setAdding(false)
    }
  }

  async function handleUpdate(id) {
    if (!editVal.trim()) { setEditId(null); return }
    try {
      const updated = await config.update(id, editVal)
      setItems(prev => prev.map(i => i.id === id ? updated : i).sort((a, b) => a.name.localeCompare(b.name)))
      showToast(`Updated to "${updated.name}"`, 'success')
    } catch (e) {
      showToast(`Failed to update: ${e.message}`, 'error')
    } finally {
      setEditId(null)
      setEditVal('')
    }
  }

  async function handleDelete(id) {
    try {
      await config.del(id)
      setItems(prev => prev.filter(i => i.id !== id))
      showToast(`Deleted successfully`, 'success')
    } catch (e) {
      showToast(`Failed to delete: ${e.message}`, 'error')
    } finally {
      setConfirmId(null)
    }
  }

  return (
    <div className="tm-section">
      <div className="tm-sec-header">
        <span className="tm-sec-label">{config.label}</span>
        <span className="tm-count">{items.length}</span>
      </div>

      {error && (
        <div className="tm-error">
          ⚠ {error}
          <button onClick={load} className="tm-retry">Retry</button>
        </div>
      )}

      {loading ? (
        <div className="tm-loading">Loading {config.label}...</div>
      ) : (
        <div className="tm-items">
          {items.map(item => (
            <div key={item.id} className="tm-item">
              {confirmId === item.id ? (
                <div className="tm-confirm-row">
                  <span>Delete <strong>"{item.name}"</strong>?</span>
                  <button className="tm-btn-danger" onClick={() => handleDelete(item.id)}>Delete</button>
                  <button className="tm-btn-ghost" onClick={() => setConfirmId(null)}>Cancel</button>
                </div>
              ) : editId === item.id ? (
                <div className="tm-edit-row">
                  <input
                    autoFocus
                    className="tm-edit-input"
                    value={editVal}
                    onChange={e => setEditVal(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleUpdate(item.id)
                      if (e.key === 'Escape') { setEditId(null); setEditVal('') }
                    }}
                  />
                  <button className="tm-btn-save" onClick={() => handleUpdate(item.id)}>Save</button>
                  <button className="tm-btn-ghost" onClick={() => { setEditId(null); setEditVal('') }}>✕</button>
                </div>
              ) : (
                <>
                  <span className="tm-item-name">{item.name}</span>
                  <div className="tm-item-actions">
                    <button className="tm-icon-btn" onClick={() => { setEditId(item.id); setEditVal(item.name) }} title="Edit">✏</button>
                    <button className="tm-icon-btn tm-del-icon" onClick={() => setConfirmId(item.id)} title="Delete">🗑</button>
                  </div>
                </>
              )}
            </div>
          ))}

          {items.length === 0 && !loading && (
            <div className="tm-empty">No {config.label} yet. Add one below.</div>
          )}
        </div>
      )}

      {/* Add new */}
      <div className="tm-add-row">
        <input
          className="tm-add-input"
          placeholder={`New ${config.label.slice(0, -1)}...`}
          value={addVal}
          onChange={e => setAddVal(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleAdd() }}
        />
        <button className="tm-add-btn" onClick={handleAdd} disabled={adding || !addVal.trim()}>
          {adding ? '…' : '+ Add'}
        </button>
      </div>
    </div>
  )
}

export default function TaxonomyManager({ showToast }) {
  return (
    <div className="taxonomy-manager">
      <div className="tm-header">
        <h2 className="ps-f-title">Taxonomy Manager</h2>
        <p className="tm-sub">Manage domains, lenses, and content types used across all content.</p>
      </div>
      <div className="tm-grid">
        {TAXONOMY_CONFIG.map(cfg => (
          <TaxonomySection key={cfg.key} config={cfg} showToast={showToast} />
        ))}
      </div>
    </div>
  )
}
