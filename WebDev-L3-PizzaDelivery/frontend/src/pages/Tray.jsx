import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import './Tray.css'

function Tray() {
  const { user } = useAuth()
  const { items, total, changeQty, removeItem } = useCart()
  const navigate = useNavigate()

  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState('')
  const [placed, setPlaced] = useState(0)

  async function handleCheckout() {
    setError('')

    if (!user) {
      navigate('/signin')
      return
    }

    if (items.some((item) => !item.custom)) {
      setError(
        'Ready-made pizzas cannot be ordered yet. Remove them, or build a custom pizza.'
      )
      return
    }

    setPlacing(true)
    try {
      for (const item of items) {
        for (let n = 0; n < item.qty; n++) {
          const res = await api.post('/orders', item.custom)
          await api.post(`/orders/${res.data._id}/pay`, { success: true })
          changeQty(item.id, -1)
          setPlaced((count) => count + 1)
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place your order.')
    } finally {
      setPlacing(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="tray-page">
        <div className="tray-empty">
          {placed > 0 && (
            <p className="tray-success">
              {placed} {placed === 1 ? 'pizza' : 'pizzas'} ordered and paid.{' '}
              <Link to="/orders">Track your orders</Link>
            </p>
          )}
          <h1>Your Order Tray is Empty</h1>
          <p>
            Choose one of our wood-fired varieties or craft a custom pizza
            with your choice of base, sauce, cheese, and vegetables.
          </p>
          <div className="tray-empty-buttons">
            <Link to="/" className="btn-outline">Browse Varieties</Link>
            <Link to="/build" className="btn-red">Build Custom Pizza</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="tray-page">
      <h1 className="tray-title">Your Order Tray</h1>

      <div className="tray-layout">
        <div className="tray-list">
          {items.map((item) => (
            <div key={item.id} className="tray-item">
              <div className="tray-item-info">
                <h3>{item.name}</h3>
                <p>{item.toppings}</p>
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                  disabled={placing}
                >
                  Remove
                </button>
              </div>

              <div className="qty-box">
                <button
                  onClick={() => changeQty(item.id, -1)}
                  disabled={placing}
                >
                  −
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => changeQty(item.id, 1)}
                  disabled={placing}
                >
                  +
                </button>
              </div>

              <div className="tray-item-price">₹{item.price * item.qty}</div>
            </div>
          ))}
        </div>

        <aside className="tray-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{total}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          {error && <div className="tray-error">{error}</div>}

          <button
            className="checkout-btn"
            onClick={handleCheckout}
            disabled={placing}
          >
            {placing ? 'Placing your order...' : 'Proceed to Checkout'}
          </button>
        </aside>
      </div>
    </div>
  )
}

export default Tray