import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">Forno Atelier</Link>

      <nav className="nav-links">
        <NavLink to="/" end>Menu</NavLink>
        <NavLink to="/build">Build Pizza</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/tray">Order Tray</NavLink>
      </nav>

      <Link to="/signin" className="signin-btn">Sign In</Link>
    </header>
  )
}

export default Navbar