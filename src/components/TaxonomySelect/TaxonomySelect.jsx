import { useState, useEffect } from 'react'
import { TaxonomyAPI } from '../../services/api'
import './TaxonomySelect.css'

export default function TaxonomySelect({ type, label, value, onChange }) {
  const [options, setOptions]       = useState([])
  const [isAddingMode, setIsAddingMode] = useState(false)
  const [newVal, setNewVal]         = useState('')
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)
  const [saving, setSaving]         = useState(false)

  useEffect(() => { loadOptions() }, [type])

  async function loadOptions() {
    setLoading(true)
    setError(null)
    try {
      let data = []
      if (type === 'domain') data = await TaxonomyAPI.getDomains()
      if (type === 'lens')   data = await TaxonomyAPI.getLenses()
      if (type === 'type')   data = await TaxonomyAPI.getTypes()
      setOptions(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSaveNew() {
    if (!newVal.trim()) {
      setIsAddingMode(false)
      return
    }
    setSaving(true)
    try {
      let inserted = null
      if (type === 'domain') inserted = await TaxonomyAPI.addDomain(newVal)
      if (type === 'lens')   inserted = await TaxonomyAPI.addLens(newVal)
      if (type === 'type')   inserted = await TaxonomyAPI.addType(newVal)

      if (inserted) {
        setOptions(prev => [...prev, inserted].sort((a, b) => a.name.localeCompare(b.name)))
        onChange(inserted.id)
      }
      setIsAddingMode(false)
      setNewVal('')
    } catch (e) {
      setError(`Failed to save: ${e.message}`)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return (
    <div className="tax-loading">Loading {label}...</div>
  )

  if (error && !isAddingMode) return (
    <div className="tax-error-wrap">
      <label>{label}</label>
      <div className="tax-error">⚠ {error}</div>
      <button className="tax-retry" onClick={loadOptions}>↺ Retry</button>
    </div>
  )

  if (isAddingMode) {
    return (
      <div className="tax-add-mode">
        <label>{label}</label>
        <div className="tax-add-row">
          <input
            type="text"
            autoFocus
            placeholder={`New ${label}...`}
            value={newVal}
            onChange={e => setNewVal(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') handleSaveNew()
              if (e.key === 'Escape') { setIsAddingMode(false); setNewVal(''); setError(null) }
            }}
          />
          <button
            type="button"
            onClick={handleSaveNew}
            className="btn-save-sm"
            disabled={saving}
          >
            {saving ? '…' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => { setIsAddingMode(false); setNewVal(''); setError(null) }}
            className="btn-cancel-sm"
          >
            ✕
          </button>
        </div>
        {error && <div className="tax-inline-error">{error}</div>}
      </div>
    )
  }

  return (
    <div className="tax-select-mode">
      <label>{label}</label>
      <select
        value={value || ''}
        onChange={e => {
          if (e.target.value === '__add_new__') {
            setIsAddingMode(true)
          } else {
            onChange(e.target.value)
          }
        }}
      >
        <option value="" disabled>Select {label}</option>
        {options.map(opt => (
          <option key={opt.id} value={opt.id}>{opt.name}</option>
        ))}
        <option value="__add_new__">+ Add New {label}</option>
      </select>
    </div>
  )
}
