import './Footer.css'

export default function Footer({ navigate }) {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <div className="f-logo">
            <span className="f-logo-icon">✦</span>
            Product Thinking Lab
          </div>
          <p className="f-desc">
            A systems-first approach to product management, growth, and AI.
          </p>
        </div>
        
        <div className="footer-links">
          <div className="f-col">
            <h4>Lab</h4>
            <button onClick={() => navigate('library')}>Library</button>
            <button onClick={() => navigate('frameworks')}>Frameworks</button>
            <button onClick={() => navigate('pulse')}>Pulse</button>
          </div>
          <div className="f-col">
            <h4>Community</h4>
            <button onClick={() => navigate('experiences')}>Experiences</button>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <div className="f-col">
            <h4>Admin</h4>
            <button className="f-studio-link" onClick={() => navigate('ptl-studio')}>
              PTL Studio ↗
            </button>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <span>&copy; {currentYear} DheeConnects. All rights reserved.</span>
        <div className="f-b-links">
          <button>Privacy</button>
          <button>Terms</button>
        </div>
      </div>
    </footer>
  )
}
