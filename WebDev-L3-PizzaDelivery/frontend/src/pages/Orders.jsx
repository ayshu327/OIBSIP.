import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import './Orders.css'

const stages = ['Order Received', 'In Kitchen', 'Sent to Delivery']

function formatDate(value) {
  return new Date(value).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function Orders() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return

    function load() {
      api
        .get('/orders/mine')
        .then((res) => {
          setOrders(res.data)
          setError('')
        })
        .catch((err) =>
          setError(err.response?.data?.message || 'Could not load your orders.')
        )
        .finally(() => setLoading(false))
    }

    load()
    const timer = setInterval(load, 10000)
    return () => clearInterval(timer)
  }, [user])

  if (!user) {
    return (
      <div className="orders-page">
        <div className="orders-gate">
          <h1>Track Your Live Orders</h1>
          <p>Sign in to view your real-time kitchen and delivery updates.</p>
          <Link to="/signin" className="btn-red">Sign In to View Orders</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="orders-page">
      <h1 className="orders-title">My Orders</h1>
      <p className="orders-sub">
        Status updates appear here automatically as the kitchen works on your
        pizza.
      </p>

      {loading && <p>Loading your orders...</p>}
      {error && <div className="orders-error">{error}</div>}

      {!loading && !error && orders.length === 0 && (
        <div className="orders-gate">
          <h2>No orders yet</h2>
          <p>Build your first custom pizza and it will show up here.</p>
          <Link to="/build" className="btn-red">Build Custom Pizza</Link>
        </div>
      )}

      <div className="orders-list">
        {orders.map((order) => {
          const stageIndex = stages.indexOf(order.status)
          const ingredients = [
            order.base?.name,
            order.sauce?.name,
            order.cheese?.name,
            ...order.veggies.map((v) => v?.name),
          ].filter(Boolean)

          return (
            <article key={order._id} className="order-card">
              <div className="order-top">
                <div>
                  <h3>Custom Pizza</h3>
                  <p className="order-date">
                    #{order._id.slice(-6).toUpperCase()} ·{' '}
                    {formatDate(order.createdAt)}
                  </p>
                </div>
                <div className="order-right">
                  <span className="order-price">₹{order.totalPrice}</span>
                  <span
                    className={
                      order.paymentStatus === 'paid'
                        ? 'badge paid'
                        : 'badge pending'
                    }
                  >
                    {order.paymentStatus === 'paid' ? 'Paid' : 'Payment pending'}
                  </span>
                </div>
              </div>

              <p className="order-ingredients">{ingredients.join(' · ')}</p>

              <div className="tracker">
                {stages.map((stage, i) => (
                  <div
                    key={stage}
                    className={
                      i < stageIndex
                        ? 'stage done'
                        : i === stageIndex
                        ? 'stage current'
                        : 'stage'
                    }
                  >
                    <span className="dot">{i <= stageIndex ? '✓' : ''}</span>
                    <span className="stage-label">{stage}</span>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default Orders