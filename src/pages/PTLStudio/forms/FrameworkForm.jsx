import { useState, useRef } from 'react'
import SectionBuilder from '../../../components/SectionBuilder/SectionBuilder'
import { ContentAPI, StorageAPI } from '../../../services/api'

export default function FrameworkForm({ title = "Framework" }) {
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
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
    const ext = droppedFile.name.split('.').pop().toLowerCase()
    if (!['pdf', 'ppt', 'pptx'].includes(ext)) {
      setMsg({ type: 'error', text: 'Only PDF, PPT, or PPTX allowed.' })
      return
    }
    setFile(droppedFile)
    setMsg({ type: '', text: '' })
  }

  const handlePublish = async () => {
    if (!formData.title) return setMsg({ type: 'error', text: 'Title is required.' })
    setUploading(true)
    setMsg({ type: '', text: 'Uploading resource and saving...' })
    
    try {
      let resource_url = null, resource_type = null
      if (file) {
        resource_url = await StorageAPI.uploadResource(file)
        resource_type = file.name.split('.').pop().toLowerCase()
      }

      await ContentAPI.createFramework({
        ...formData,
        content: sections,
        resource_url,
        resource_type,
        published_at: formData.status === 'published' ? new Date().toISOString() : null,
      })
      
      setMsg({ type: 'success', text: `${title} Published successfully!` })
      setFormData({ title: '', summary: '', status: 'published' })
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
      <h2 className="ps-f-title">Publish {title}</h2>
      
      <div className="ps-field">
        <label>Title</label>
        <input name="title" className="ps-input" value={formData.title} onChange={handleChange} placeholder="Framework name..." autoFocus />
      </div>

      <div className="ps-field">
        <label>Description (Short)</label>
        <textarea name="summary" className="ps-textarea" value={formData.summary} onChange={handleChange} placeholder="Brief summary of the framework..." style={{minHeight: 100}} />
      </div>

      <div className="ps-field" style={{ marginTop: 30 }}>
        <label>Resource Upload (Optional)</label>
        <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".pdf,.ppt,.pptx" onChange={handleFileDrop} />
        {!file ? (
          <div className="ps-uploader" onDragOver={e => e.preventDefault()} onDrop={handleFileDrop} onClick={() => fileInputRef.current?.click()}>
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
