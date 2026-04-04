import './FrameworkDetail.css'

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

      {/* Step-by-step */}
      <div className="fwd-sec">
        <div className="fwd-sec-t">Step-by-Step</div>
        <ul>
          {fw.steps.map((step, i) => <li key={i}>{step}</li>)}
        </ul>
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
