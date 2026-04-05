import './FrameworkDetail.css'
import ContentEngine from '../../components/ContentRenderer/ContentRenderer'

export default function FrameworkDetail({ fw, goBack, doSearch, navigate }) {
  function handlePTLChip(ptlLabel) {
    // e.g. "#07 Swiggy Ads" → search "Swiggy Ads"
    const searchTerm = ptlLabel.split(' ').slice(1).join(' ')
    doSearch(searchTerm)
    navigate('library')
  }

  return (
    <div className="fwd-page">
      <button className="dtl-back" onClick={goBack}>← Back to Frameworks</button>

      {/* Hero */}
      <div className="fwd-hero">
        <div className="fwd-hero-icon">{fw.icon}</div>
        <div className="fwd-hero-title">{fw.title}</div>
        <div style={{ margin: '8px 0 12px' }}>
          <span className="chip ch-or" style={{ fontSize: 11 }}>{fw.tag}</span>
        </div>
        <div className="fwd-hero-desc">{fw.desc}</div>
      </div>

      {/* Dynamic Content Sections */}
      <div className="fwd-dynamic-content" style={{ marginTop: 40, padding: '0 20px' }}>
        {fw.content && Array.isArray(fw.content) ? (
          fw.content.map(s => (
            <ContentEngine key={s.id || Math.random()} section={s} tc={{ c: 'var(--or)', bg: 'var(--or-d)' }} />
          ))
        ) : (
          !!fw.steps && (
            <div className="fwd-sec" style={{ marginTop: 0, padding: 0 }}>
              <div className="fwd-sec-t">Step-by-Step</div>
              <ul>
                {fw.steps.map((step, i) => <li key={i}>{step}</li>)}
              </ul>
            </div>
          )
        )}
      </div>

      {/* Used in PTLs */}
      <div className="fwd-sec">
        <div className="fwd-sec-t">Used in PTLs</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {fw.ptls.map(ptl => (
            <span
              key={ptl}
              className="chip ch-or fwd-ptl-chip"
              onClick={() => handlePTLChip(ptl)}
            >
              {ptl}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
