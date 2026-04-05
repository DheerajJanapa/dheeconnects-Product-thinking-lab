import { useState } from 'react'
import './SectionBuilder.css'

// Initial data structures for the new block types
const INIT_TYPES = {
  text:      { content: '' },
  quote:     { text: '' },
  insight:   { title: '', desc: '' },
  bullets:   { items: [''] },
  metrics:   { cards: [{ l: 'Label', v: '0', c: '+0%' }] },
  table:     { rows: [{ aspect: 'Feature', col1: 'Opt A', col2: 'Opt B' }] }
}

export default function SectionBuilder({ sections, setSections }) {
  const [isAdding, setIsAdding] = useState(false)
  const [newType, setNewType] = useState('text')
  const [newLabel, setNewLabel] = useState('')

  const handleAdd = () => {
    if (!newLabel.trim()) return alert('Please enter a section label')
    const newSection = {
      id: Date.now().toString(),
      label: newLabel,
      type: newType,
      ...JSON.parse(JSON.stringify(INIT_TYPES[newType] || {}))
    }
    setSections([...sections, newSection])
    setIsAdding(false)
    setNewLabel('')
  }

  const handleDelete = (id) => {
    setSections(sections.filter(s => s.id !== id))
  }

  const updateSection = (id, newProps) => {
    setSections(sections.map(s => s.id === id ? { ...s, ...newProps } : s))
  }

  // --- Type-specific Editors ---

  const renderEditor = (sec) => {
    if (sec.type === 'text') {
      return (
        <div className="sb-ed-col">
          <label>Text Content (Markdown/HTML supported)</label>
          <textarea className="sb-ed-text" value={sec.content || ''} onChange={e => updateSection(sec.id, { content: e.target.value })} placeholder="Type rich content here..." />
        </div>
      )
    }
    if (sec.type === 'quote') {
      return (
        <div className="sb-ed-col">
          <label>Quote Statement</label>
          <textarea className="sb-ed-text" value={sec.text || ''} onChange={e => updateSection(sec.id, { text: e.target.value })} placeholder="Hypothesis or quote..." style={{minHeight: 60}} />
        </div>
      )
    }
    if (sec.type === 'insight') {
      return (
        <div className="sb-ed-col">
          <label>Insight Title</label>
          <input className="sb-ed-input" value={sec.title || ''} onChange={e => updateSection(sec.id, { title: e.target.value })} placeholder="Takeaway title..." />
          <label style={{marginTop: 10}}>Insight Description</label>
          <textarea className="sb-ed-text" value={sec.desc || ''} onChange={e => updateSection(sec.id, { desc: e.target.value })} placeholder="Deeper dive..." style={{minHeight: 60}}/>
        </div>
      )
    }
    if (sec.type === 'bullets') {
      return (
        <div className="sb-ed-col">
          {sec.items?.map((item, i) => (
            <div key={i} className="sb-ed-row">
              <input className="sb-ed-input" value={item} onChange={e => {
                const arr = [...sec.items]; arr[i] = e.target.value; updateSection(sec.id, { items: arr })
              }} placeholder="List item..." />
              <button className="sb-del-icon" onClick={() => updateSection(sec.id, { items: sec.items.filter((_, idx)=>idx!==i) })}>✕</button>
            </div>
          ))}
          <button className="sb-add-item" onClick={() => updateSection(sec.id, { items: [...(sec.items||[]), ''] })}>+ Add Bullet</button>
        </div>
      )
    }
    if (sec.type === 'metrics') {
      return (
        <div className="sb-ed-col">
          {sec.cards?.map((card, i) => (
            <div key={i} className="sb-ed-row" style={{background:'var(--b1)', padding: 10, borderRadius: 8}}>
              <input className="sb-ed-input" value={card.l} onChange={e => { const c = [...sec.cards]; c[i].l = e.target.value; updateSection(sec.id, { cards: c })}} placeholder="Label (e.g. Retention)" />
              <input className="sb-ed-input" value={card.v} onChange={e => { const c = [...sec.cards]; c[i].v = e.target.value; updateSection(sec.id, { cards: c })}} placeholder="Value (e.g. 45%)" />
              <input className="sb-ed-input" value={card.c} onChange={e => { const c = [...sec.cards]; c[i].c = e.target.value; updateSection(sec.id, { cards: c })}} placeholder="Change (e.g. +5%)" />
              <button className="sb-del-icon" onClick={() => updateSection(sec.id, { cards: sec.cards.filter((_, idx)=>idx!==i) })}>✕</button>
            </div>
          ))}
          <button className="sb-add-item" onClick={() => updateSection(sec.id, { cards: [...(sec.cards||[]), {l:'Metric', v:'0', c:''}] })}>+ Add Metric</button>
        </div>
      )
    }
    if (sec.type === 'table') {
      return (
        <div className="sb-ed-col">
          {sec.rows?.map((r, i) => (
            <div key={i} className="sb-ed-row" style={{background:'var(--b1)', padding: 10, borderRadius: 8}}>
              <input className="sb-ed-input" value={r.aspect || ''} onChange={e => { const a = [...sec.rows]; a[i].aspect = e.target.value; updateSection(sec.id, { rows: a })}} placeholder="Aspect header" />
              <input className="sb-ed-input" value={r.col1 || ''} onChange={e => { const a = [...sec.rows]; a[i].col1 = e.target.value; updateSection(sec.id, { rows: a })}} placeholder="Col 1 Value" />
              <input className="sb-ed-input" value={r.col2 || ''} onChange={e => { const a = [...sec.rows]; a[i].col2 = e.target.value; updateSection(sec.id, { rows: a })}} placeholder="Col 2 Value" />
              <button className="sb-del-icon" onClick={() => updateSection(sec.id, { rows: sec.rows.filter((_, idx)=>idx!==i) })}>✕</button>
            </div>
          ))}
          <button className="sb-add-item" onClick={() => updateSection(sec.id, { rows: [...(sec.rows||[]), {aspect:'', col1:'', col2:''}] })}>+ Add Row</button>
        </div>
      )
    }
    
    // Legacy support fallback
    return <div className="sb-ed-legacy">Legacy {sec.type} section — edit content via raw JSON if needed.</div>
  }

  return (
    <div className="section-builder">
      <div className="sb-header">
        <h3 className="sb-title">Content Segments</h3>
        <span className="sb-count">{sections.length} sections</span>
      </div>

      <div className="sb-list">
        {sections.map((sec, i) => (
          <div key={sec.id} className="sb-card">
            <div className="sb-card-header">
              <div style={{display:'flex', alignItems:'center', gap: 10}}>
                <span className="sb-num">{i + 1}</span>
                <span className="sb-label">{sec.label}</span>
                <span className="sb-type badge">{sec.type}</span>
              </div>
              <button className="sb-del" onClick={() => handleDelete(sec.id)}>Delete</button>
            </div>
            <div className="sb-card-body">
              {renderEditor(sec)}
            </div>
          </div>
        ))}
      </div>

      {isAdding ? (
        <div className="sb-add-box">
          <div className="sb-add-row">
            <input 
              placeholder="Section Navigation Label..." 
              autoFocus
              className="sb-ed-input" 
              value={newLabel} 
              onChange={e => setNewLabel(e.target.value)} 
            />
            <select className="sb-ed-select" value={newType} onChange={e => setNewType(e.target.value)}>
              <option value="text">Text</option>
              <option value="table">Comparison Table</option>
              <option value="quote">Quote / Hypothesis</option>
              <option value="metrics">Metrics Layout</option>
              <option value="bullets">Bullet Points</option>
              <option value="insight">Insight Card</option>
            </select>
            <button className="btn-add-confirm" onClick={handleAdd}>Confirm</button>
            <button className="btn-add-cancel" onClick={() => setIsAdding(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <button type="button" className="sb-add-btn" onClick={() => setIsAdding(true)}>
          + Add Content Section
        </button>
      )}
    </div>
  )
}
