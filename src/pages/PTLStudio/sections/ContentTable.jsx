import { useState } from 'react'

// columns = [{ key, label, render? }]
export default function ContentTable({ items, onEdit, onDelete, loading }) {
  const [confirmId, setConfirmId] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async (id) => {
    setDeleting(true)
    try {
      await onDelete(id)
    } finally {
      setDeleting(false)
      setConfirmId(null)
    }
  }

  if (loading) {
    return (
      <div className="ct-empty">
        <div className="ct-spinner" />
        <span>Loading content...</span>
      </div>
    )
  }

  if (!items || items.length === 0) {
    return (
      <div className="ct-empty">
        <div className="ct-empty-icon">📭</div>
        <div className="ct-empty-text">No items yet. Create your first entry above.</div>
      </div>
    )
  }

  return (
    <div className="ct-wrap">
      <div className="ct-list">
        {items.map((item) => (
          <div key={item.id} className={`ct-row ${confirmId === item.id ? 'ct-row-confirm' : ''}`}>
            {confirmId === item.id ? (
              // Confirm delete row
              <div className="ct-confirm-row">
                <span className="ct-confirm-text">
                  Delete <strong>"{item.title}"</strong>? This cannot be undone.
                </span>
                <div className="ct-confirm-actions">
                  <button
                    className="ct-btn ct-btn-danger"
                    onClick={() => handleDelete(item.id)}
                    disabled={deleting}
                  >
                    {deleting ? 'Deleting…' : 'Yes, Delete'}
                  </button>
                  <button
                    className="ct-btn ct-btn-ghost"
                    onClick={() => setConfirmId(null)}
                    disabled={deleting}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="ct-info">
                  <div className="ct-title">{item.title || '(Untitled)'}</div>
                  <div className="ct-meta">
                    {item.status && (
                      <span className={`ct-badge ${item.status === 'published' ? 'ct-pub' : 'ct-draft'}`}>
                        {item.status}
                      </span>
                    )}
                    {item.domain?.name && (
                      <span className="ct-tag">{item.domain.name}</span>
                    )}
                    {item.lens?.name && (
                      <span className="ct-tag">{item.lens.name}</span>
                    )}
                    {item.difficulty && (
                      <span className="ct-tag">{item.difficulty}</span>
                    )}
                    {item.created_at && (
                      <span className="ct-date">
                        {new Date(item.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', year: '2-digit'
                        })}
                      </span>
                    )}
                  </div>
                </div>
                <div className="ct-actions">
                  <button
                    className="ct-btn ct-btn-edit"
                    onClick={() => onEdit(item)}
                  >
                    ✏ Edit
                  </button>
                  <button
                    className="ct-btn ct-btn-del"
                    onClick={() => setConfirmId(item.id)}
                  >
                    🗑
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
