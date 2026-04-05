import { useState, useRef } from 'react'
import TaxonomySelect from '../../../components/TaxonomySelect/TaxonomySelect'
import SectionBuilder from '../../../components/SectionBuilder/SectionBuilder'
import { ContentAPI, StorageAPI } from '../../../services/api'

export default function PTLForm() {
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    domain_id: '',
    lens_id: '',
    type_id: '',
    difficulty: 'Beginner',
    read_time: '',
    status: 'published'
  })
  
  const [sections, setSections] = useState([])
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [msg, setMsg] = useState({ type: '', text: '' })
  const fileInputRef = useRef(null)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFileDrop = (e) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer?.files[0] || e.target.files[0]
    if (!droppedFile) return
    
    // Check type
    const ext = droppedFile.name.split('.').pop().toLowerCase()
    if (!['pdf', 'ppt', 'pptx'].includes(ext)) {
      setMsg({ type: 'error', text: 'Only PDF, PPT, or PPTX allowed.' })
      return
    }
    setFile(droppedFile)
    setMsg({ type: '', text: '' })
  }

  const handlePublish = async () => {
    if (!formData.title || !formData.domain_id || !formData.lens_id || !formData.type_id) {
      setMsg({ type: 'error', text: 'Please fill all required taxonomy & title fields.' })
      return
    }
    
    setUploading(true)
    setMsg({ type: '', text: 'Uploading resource and saving...' })
    
    try {
      let resource_url = null
      let resource_type = null
      
      if (file) {
        resource_url = await StorageAPI.uploadResource(file)
        resource_type = file.name.split('.').pop().toLowerCase()
      }

      await ContentAPI.createPTL({
        ...formData,
        content: sections,
        resource_url,
        resource_type,
        published_at: formData.status === 'published' ? new Date().toISOString() : null,
      })
      
      setMsg({ type: 'success', text: 'PTL Published successfully!' })
      // Reset form
      setFormData({
        title: '', summary: '', domain_id: '', lens_id: '', type_id: '',
        difficulty: 'Beginner', read_time: '', status: 'published'
      })
      setSections([])
      setFile(null)
    } catch (e) {
      console.error(e)
      setMsg({ type: 'error', text: 'Failed to publish. Check console.' })
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="ps-form">
      <h2 className="ps-f-title">Publish PTL Breakdown</h2>
      
      <div className="ps-field">
        <label>Title</label>
        <input name="title" className="ps-input" value={formData.title} onChange={handleChange} placeholder="e.g. The Shorts Trap" autoFocus />
      </div>

      <div className="ps-field">
        <label>Executive Summary / Hook</label>
        <textarea name="summary" className="ps-textarea" value={formData.summary} onChange={handleChange} placeholder="Why this matters..." />
      </div>

      <div className="ps-row">
        <div className="ps-field">
          <TaxonomySelect type="domain" label="Domain" value={formData.domain_id} onChange={val => setFormData(p => ({...p, domain_id: val}))} />
        </div>
        <div className="ps-field">
          <TaxonomySelect type="lens" label="Lens" value={formData.lens_id} onChange={val => setFormData(p => ({...p, lens_id: val}))} />
        </div>
        <div className="ps-field">
          <TaxonomySelect type="type" label="PTL Type" value={formData.type_id} onChange={val => setFormData(p => ({...p, type_id: val}))} />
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
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          accept=".pdf,.ppt,.pptx"
          onChange={handleFileDrop} 
        />
        
        {!file ? (
          <div 
            className="ps-uploader" 
            onDragOver={e => e.preventDefault()}
            onDrop={handleFileDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="ps-u-icon">📄</div>
            <div className="ps-u-text">Click to browse or drag a file here</div>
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
        <div className={`ps-msg ${msg.type}`}>{msg.text}</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <select name="status" className="ps-input" value={formData.status} onChange={handleChange} style={{ width: 140 }}>
            <option value="published">Publish Now</option>
            <option value="draft">Save Draft</option>
          </select>
          <button className="btn-publish" onClick={handlePublish} disabled={uploading}>
            {uploading ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </div>
    </div>
  )
}
