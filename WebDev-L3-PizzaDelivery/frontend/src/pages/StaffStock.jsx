import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import StaffTabs from '../components/StaffTabs'
import './Staff.css'

const groups = [
  { key: 'base', title: 'Bases' },
  { key: 'sauce', title: 'Sauces' },
  { key: 'cheese', title: 'Cheeses' },
  { key: 'veggie', title: 'Vegetables' },
]

function StaffStock() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [amounts, setAmounts] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState('')

  const isAdmin = user?.role === 'admin'

  async function load() {
    try {
      const res = await api.get('/inventory')
      setItems(res.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load stock.')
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

  async function refill(item) {
    const amount = Number(amounts[item._id])
    if (!amount || amount < 1) {
      setError('Enter a number of 1 or more to add.')
      return
    }

    setBusyId(item._id)
    setError('')
    try {
      await api.put(`/inventory/${item._id}`, {
        quantity: item.quantity + amount,
      })
      setAmounts((current) => ({ ...current, [item._id]: '' }))
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update stock.')
    } finally {
      setBusyId('')
    }
  }

  if (!user) {
    return (
      <div className="staff-page">
        <div className="staff-gate">
          <h1>Staff Portal</h1>
          <p>Sign in with a staff account to manage kitchen stock.</p>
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

  const lowCount = items.filter((i) => i.quantity <= i.threshold).length

  return (
    <div className="staff-page">
      <h1 className="staff-title">Staff Portal</h1>
      <StaffTabs />
      <p className="staff-sub">
        Ingredient stock. Items at or below their alert level are marked low.
      </p>

      <div className="staff-stats">
        <div className="stat-card">
          <span className="stat-number">{items.length}</span>
          <span className="stat-label">Ingredients</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{lowCount}</span>
          <span className="stat-label">Running low</span>
        </div>
      </div>

      {loading && <p>Loading stock...</p>}
      {error && <div className="staff-error">{error}</div>}

      {groups.map((group) => (
        <section key={group.key} className="stock-group">
          <h2>{group.title}</h2>
          <div className="stock-list">
            {items
              .filter((i) => i.category === group.key)
              .map((item) => {
                const low = item.quantity <= item.threshold
                return (
                  <div key={item._id} className="stock-row">
                    <div className="stock-name">
                      <strong>{item.name}</strong>
                      <span>
                        ₹{item.price} · alert at {item.threshold}
                      </span>
                    </div>

                    <div className="stock-qty">
                      <span className={low ? 'qty-number low' : 'qty-number'}>
                        {item.quantity}
                      </span>
                      <span className="qty-label">
                        {low ? 'Low stock' : 'In stock'}
                      </span>
                    </div>

                    <div className="stock-refill">
                      <input
                        type="number"
                        min="1"
                        placeholder="Add"
                        value={amounts[item._id] || ''}
                        onChange={(e) =>
                          setAmounts((current) => ({
                            ...current,
                            [item._id]: e.target.value,
                          }))
                        }
                      />
                      <button
                        onClick={() => refill(item)}
                        disabled={busyId === item._id}
                      >
                        Refill
                      </button>
                    </div>
                  </div>
                )
              })}
          </div>
        </section>
      ))}
    </div>
  )
}

export default StaffStock