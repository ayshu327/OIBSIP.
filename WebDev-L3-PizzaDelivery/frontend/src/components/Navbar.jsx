import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import './Navbar.css'

function Navbar() {
  const { user, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo">Forno Atelier</Link>

      <nav className="nav-links">
        <NavLink to="/" end>Menu</NavLink>
        <NavLink to="/build">Build Pizza</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/tray"> Order Tray{count > 0 && ` (${count})`}
        </NavLink>
      </nav>

      {user ? (
        <div className="user-area">
          <span className="user-name">Hi, {user.name}</span>
          <button className="signout-btn" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      ) : (
        <Link to="/signin" className="signin-btn">Sign In</Link>
      )}
    </header>
  )
}

export default Navbar