import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import './Staff.css'
import StaffTabs from '../components/StaffTabs'

const stages = ['Order Received', 'In Kitchen', 'Sent to Delivery']
const filters = ['All', ...stages]

function formatDate(value) {
  return new Date(value).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function Staff() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState('')

  const isAdmin = user?.role === 'admin'

  async function load() {
    try {
      const res = await api.get('/orders')
      setOrders(res.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load orders.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isAdmin) return
    load()
    const timer = setInterval(load, 10000)
    return () => clearInterval(timer)
  }, [isAdmin])

  async function updateStatus(id, status) {
    setBusyId(id)
    try {
      await api.put(`/orders/${id}/status`, { status })
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update the order.')
    } finally {
      setBusyId('')
    }
  }

  if (!user) {
    return (
      <div className="staff-page">
        <div className="staff-gate">
          <h1>Staff Portal</h1>
          <p>Sign in with a staff account to manage kitchen orders.</p>
          <Link to="/signin" className="btn-red">Sign In</Link>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="staff-page">
        <div className="staff-gate">
          <h1>Staff Only</h1>
          <p>This page is for kitchen staff. Your account does not have access.</p>
          <Link to="/" className="btn-outline">Back to Menu</Link>
        </div>
      </div>
    )
  }

  const visible =
    filter === 'All' ? orders : orders.filter((o) => o.status === filter)

  return (
    <div className="staff-page">
      <h1 className="staff-title">Staff Portal</h1>
      <h1 className="staff-title">Staff Portal</h1>
      <StaffTabs />
      <p className="staff-sub">
        All customer orders. This list refreshes every 10 seconds.
      </p>

      <div className="staff-stats">
        {stages.map((stage) => (
          <div key={stage} className="stat-card">
            <span className="stat-number">
              {orders.filter((o) => o.status === stage).length}
            </span>
            <span className="stat-label">{stage}</span>
          </div>
        ))}
      </div>

      <div className="staff-filters">
        {filters.map((f) => (
          <button
            key={f}
            className={filter === f ? 'filter active' : 'filter'}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {loading && <p>Loading orders...</p>}
      {error && <div className="staff-error">{error}</div>}

      {!loading && visible.length === 0 && (
        <p className="staff-empty">No orders in this view.</p>
      )}

      <div className="staff-list">
        {visible.map((order) => {
          const ingredients = [
            order.base?.name,
            order.sauce?.name,
            order.cheese?.name,
            ...order.veggies.map((v) => v?.name),
          ].filter(Boolean)

          return (
            <article key={order._id} className="staff-order">
              <div className="staff-order-top">
                <div>
                  <h3>
                    #{order._id.slice(-6).toUpperCase()} ·{' '}
                    {order.user?.name || 'Unknown customer'}
                  </h3>
                  <p className="staff-meta">
                    {order.user?.email} · {formatDate(order.createdAt)}
                  </p>
                </div>
                <div className="staff-right">
                  <span className="staff-price">₹{order.totalPrice}</span>
                  <span
                    className={
                      order.paymentStatus === 'paid'
                        ? 'pay-badge paid'
                        : 'pay-badge pending'
                    }
                  >
                    {order.paymentStatus === 'paid' ? 'Paid' : 'Payment pending'}
                  </span>
                </div>
              </div>

              <p className="staff-ingredients">{ingredients.join(' · ')}</p>

              <div className="status-buttons">
                {stages.map((stage) => (
                  <button
                    key={stage}
                    className={
                      order.status === stage ? 'status-btn current' : 'status-btn'
                    }
                    disabled={busyId === order._id || order.status === stage}
                    onClick={() => updateStatus(order._id, stage)}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default Staff