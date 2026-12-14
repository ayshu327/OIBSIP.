import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <p>Forno Atelier Wood-Fired Kitchen · Fresh sourdough baked daily</p>

      <div className="footer-links">
        <Link to="/build">Custom Builder</Link>
        <Link to="/orders">Live Tracking</Link>
        <Link to="/staff">Staff Portal</Link>
      </div>
    </footer>
  )
}

export default Footer
