import { useState, useRef, useEffect } from 'react'
import TaxonomySelect from '../../../components/TaxonomySelect/TaxonomySelect'
import SectionBuilder from '../../../components/SectionBuilder/SectionBuilder'
import { ContentAPI, StorageAPI } from '../../../services/api'

const EMPTY_FORM = {
  title: '', summary: '', domain_id: '', lens_id: '', type_id: '',
  difficulty: 'Beginner', read_time: '', status: 'published'
}

export default function PTLForm({ editingItem, onSuccess, showToast }) {
  const isEdit = Boolean(editingItem)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [sections, setSections] = useState([])
  const [file, setFile]         = useState(null)
  const [busy, setBusy]         = useState(false)
  const fileInputRef = useRef(null)

  // Pre-fill form when editingItem changes
  useEffect(() => {
    if (editingItem) {
      setFormData({
        title:      editingItem.title      || '',
        summary:    editingItem.summary    || '',
        domain_id:  editingItem.domain_id  || editingItem.domain?.id || '',
        lens_id:    editingItem.lens_id    || editingItem.lens?.id   || '',
        type_id:    editingItem.type_id    || editingItem.type?.id   || '',
        difficulty: editingItem.difficulty || 'Beginner',
        read_time:  editingItem.read_time  || '',
        status:     editingItem.status     || 'published',
      })
      setSections(Array.isArray(editingItem.content) ? editingItem.content : [])
      setFile(null)
    } else {
      setFormData(EMPTY_FORM)
      setSections([])
      setFile(null)
    }
  }, [editingItem])

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFileDrop = (e) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer?.files[0] || e.target.files[0]
    if (!droppedFile) return
    const ext = droppedFile.name.split('.').pop().toLowerCase()
    if (!['pdf', 'ppt', 'pptx'].includes(ext)) {
      showToast('Only PDF, PPT, or PPTX allowed.', 'error')
      return
    }
    setFile(droppedFile)
  }

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      showToast('Title is required.', 'error')
      return
    }
    if (!formData.domain_id || !formData.lens_id || !formData.type_id) {
      showToast('Domain, Lens, and PTL Type are required.', 'error')
      return
    }

    setBusy(true)
    try {
      let resource_url  = isEdit ? (editingItem.resource_url || null) : null
      let resource_type = isEdit ? (editingItem.resource_type || null) : null

      if (file) {
        resource_url  = await StorageAPI.uploadResource(file)
        resource_type = file.name.split('.').pop().toLowerCase()
      }

      const payload = {
        ...formData,
        content: sections,
        resource_url,
        resource_type,
        published_at: formData.status === 'published' ? new Date().toISOString() : null,
      }

      if (isEdit) {
        await ContentAPI.updatePTL(editingItem.id, payload)
        showToast('PTL updated successfully!', 'success')
      } else {
        await ContentAPI.createPTL(payload)
        showToast('PTL published successfully!', 'success')
      }

      if (!isEdit) {
        setFormData(EMPTY_FORM)
        setSections([])
        setFile(null)
      }
      onSuccess?.()
    } catch (e) {
      showToast(`Failed: ${e.message}`, 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="ps-form">
      <h2 className="ps-f-title">{isEdit ? `Editing: ${editingItem.title}` : 'Publish PTL Breakdown'}</h2>

      <div className="ps-field">
        <label>Title *</label>
        <input name="title" className="ps-input" value={formData.title} onChange={handleChange} placeholder="e.g. The Shorts Trap" autoFocus />
      </div>

      <div className="ps-field">
        <label>Executive Summary / Hook</label>
        <textarea name="summary" className="ps-textarea" value={formData.summary} onChange={handleChange} placeholder="Why this matters..." />
      </div>

      <div className="ps-row">
        <div className="ps-field">
          <TaxonomySelect type="domain" label="Domain *" value={formData.domain_id} onChange={val => setFormData(p => ({ ...p, domain_id: val }))} />
        </div>
        <div className="ps-field">
          <TaxonomySelect type="lens" label="Lens *" value={formData.lens_id} onChange={val => setFormData(p => ({ ...p, lens_id: val }))} />
        </div>
        <div className="ps-field">
          <TaxonomySelect type="type" label="PTL Type *" value={formData.type_id} onChange={val => setFormData(p => ({ ...p, type_id: val }))} />
        </div>
      </div>

      <div className="ps-row">
        <div className="ps-field">
          <label>Difficulty</label>
          <select name="difficulty" className="ps-input" value={formData.difficulty} onChange={handleChange}>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
        <div className="ps-field">
          <label>Read Time</label>
          <input name="read_time" className="ps-input" value={formData.read_time} onChange={handleChange} placeholder="e.g. 8 min" />
        </div>
      </div>

      <div className="ps-field" style={{ marginTop: 30 }}>
        <label>Resource Upload (Optional)</label>
        <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".pdf,.ppt,.pptx" onChange={handleFileDrop} />
        {!file ? (
          <div className="ps-uploader" onDragOver={e => e.preventDefault()} onDrop={handleFileDrop} onClick={() => fileInputRef.current?.click()}>
            <div className="ps-u-icon">📄</div>
            <div className="ps-u-text">{isEdit && editingItem.resource_url ? `Replace current file — or leave empty to keep` : 'Click to browse or drag a file here'}</div>
            <div className="ps-u-sub">PDF, PPT, or PPTX up to 10MB</div>
          </div>
        ) : (
          <div className="ps-u-file">
            <span>📎 {file.name}</span>
            <button className="ps-u-clear" onClick={() => setFile(null)}>✕</button>
          </div>
        )}
      </div>

      <SectionBuilder sections={sections} setSections={setSections} />

      <div className="ps-actions">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <select name="status" className="ps-input" value={formData.status} onChange={handleChange} style={{ width: 140 }}>
            <option value="published">Publish Now</option>
            <option value="draft">Save Draft</option>
          </select>
          <button className="btn-publish" onClick={handleSubmit} disabled={busy}>
            {busy ? (isEdit ? 'Updating...' : 'Publishing...') : (isEdit ? 'Update PTL' : 'Publish')}
          </button>
          {isEdit && (
            <button className="btn-cancel-edit" onClick={() => onSuccess?.()}>
              Cancel Edit
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
