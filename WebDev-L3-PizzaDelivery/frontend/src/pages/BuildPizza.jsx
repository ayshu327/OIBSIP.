import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import './BuildPizza.css'
import { useCart } from '../context/CartContext'
import PizzaPreview from '../components/PizzaPreview'

const singleSteps = [
  { key: 'base', number: '01', title: 'Choose a Base' },
  { key: 'sauce', number: '02', title: 'Choose a Sauce' },
  { key: 'cheese', number: '03', title: 'Choose a Cheese' },
]

function BuildPizza() {
  const { user } = useAuth()
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const [choice, setChoice] = useState({ base: null, sauce: null, cheese: null })
  const [veggies, setVeggies] = useState([])
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (!user) return
    api
      .get('/inventory')
      .then((res) => setItems(res.data))
      .catch((err) =>
        setError(err.response?.data?.message || 'Could not load ingredients.')
      )
      .finally(() => setLoading(false))
  }, [user])

  function pick(category, id) {
    setChoice((current) => ({ ...current, [category]: id }))
  }

  function toggleVeggie(id) {
    setVeggies((current) =>
      current.includes(id)
        ? current.filter((v) => v !== id)
        : [...current, id]
    )
  }

  function byId(id) {
    return items.find((i) => i._id === id)
  }

  function ofCategory(category) {
    return items.filter((i) => i.category === category)
  }

  const chosenIds = [choice.base, choice.sauce, choice.cheese, ...veggies]
  const unitPrice = chosenIds
    .filter(Boolean)
    .reduce((sum, id) => sum + (byId(id)?.price || 0), 0)
  const total = unitPrice * qty
  const isComplete = choice.base && choice.sauce && choice.cheese
    function handleAdd() {
    const veggieNames = veggies.map((id) => byId(id)?.name).filter(Boolean)

    addItem(
      {
        id: `custom-${Date.now()}`,
        name: 'Custom Pizza',
        toppings: [
          byId(choice.base)?.name,
          byId(choice.sauce)?.name,
          byId(choice.cheese)?.name,
          ...veggieNames,
        ].join(' · '),
        price: unitPrice,
        custom: {
          base: choice.base,
          sauce: choice.sauce,
          cheese: choice.cheese,
          veggies,
        },
      },
      qty
    )

    setChoice({ base: null, sauce: null, cheese: null })
    setVeggies([])
    setQty(1)
    setAdded(true)
    setTimeout(() => setAdded(false), 4000)
  }

  if (!user) {
    return (
      <div className="builder-page">
        <div className="builder-gate">
          <h1>Custom Pizza Builder</h1>
          <p>Sign in to build your pizza and see live ingredient stock.</p>
          <Link to="/signin" className="btn-red">Sign In</Link>
        </div>
      </div>
    )
  }

  function renderOption(item, selected, onClick, isVeggie) {
    const out = item.quantity < 1
    const className =
      'option-card' + (selected ? ' selected' : '') + (out ? ' out' : '')

    return (
      <button
        key={item._id}
        className={className}
        disabled={out}
        onClick={onClick}
      >
        <div className="option-top">
          <span className="option-name">
            {isVeggie && (
              <span className={selected ? 'check checked' : 'check'}>
                {selected ? '✓' : ''}
              </span>
            )}
            {item.name}
          </span>
          <span className="option-price">
            {item.category === 'base' ? '' : '+'}₹{item.price}
          </span>
        </div>
        <div className="option-bottom">
          <span>
            {out
              ? 'Out of stock'
              : `${item.quantity} ${isVeggie ? 'portions left' : 'in stock'}`}
          </span>
          {selected && !isVeggie && (
            <span className="option-selected">✓ Selected</span>
          )}
        </div>
      </button>
    )
  }

  return (
    <div className="builder-page">
      <p className="builder-tag">Four-Step Artisanal Configurator</p>
      <h1>Custom Pizza Builder</h1>
      <p className="builder-sub">
        Select your preferred crust, house-prepared sauce, cheese, and as many
        fresh vegetables as you like. Availability reflects real-time kitchen
        inventory.
      </p>

      {loading && <p className="builder-note">Loading ingredients...</p>}
      {error && <p className="builder-error">{error}</p>}

      <div className="builder-layout">
        <div className="builder-steps">
          {singleSteps.map((step) => (
            <section key={step.key} className="builder-step">
              <div className="step-header">
                <h2>{step.number}. {step.title}</h2>
                <span>
                  {ofCategory(step.key).length} options · Select 1
                </span>
              </div>
              <div className="options-grid">
                {ofCategory(step.key).map((item) =>
                  renderOption(
                    item,
                    choice[step.key] === item._id,
                    () => pick(step.key, item._id),
                    false
                  )
                )}
              </div>
            </section>
          ))}

          <section className="builder-step">
            <div className="step-header">
              <h2>04. Choose Vegetables</h2>
              <span>Multiple select · {veggies.length} chosen</span>
            </div>
            <div className="options-grid">
              {ofCategory('veggie').map((item) =>
                renderOption(
                  item,
                  veggies.includes(item._id),
                  () => toggleVeggie(item._id),
                  true
                )
              )}
            </div>
          </section>
        </div>

        <aside className="builder-summary">
          <PizzaPreview
            base={byId(choice.base)}
            sauce={byId(choice.sauce)}
            cheese={byId(choice.cheese)}
            veggies={veggies.map((id) => byId(id)).filter(Boolean)}
          />
          <div className="summary-rows">
            <div className="summary-line">
              <span>Base</span>
              <span>{byId(choice.base)?.name || '—'}</span>
            </div>
            <div className="summary-line">
              <span>Sauce</span>
              <span>{byId(choice.sauce)?.name || '—'}</span>
            </div>
            <div className="summary-line">
              <span>Cheese</span>
              <span>{byId(choice.cheese)?.name || '—'}</span>
            </div>
            <div className="summary-line">
              <span>Vegetables</span>
              <span>{veggies.length} selected</span>
            </div>
          </div>

          <div className="price-row">
            <span>Pizza Unit Price</span>
            <span>₹{unitPrice}</span>
          </div>

          <div className="price-row">
            <span>Quantity</span>
            <div className="qty-box">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
          </div>

          <div className="price-total">
            <span>Custom Total</span>
            <span>₹{total}</span>
          </div>

          <button
            className="add-custom-btn" disabled={!isComplete} onClick={handleAdd}
          >
            Add Custom Pizza to Tray
          </button>
          {!isComplete && (
            <p className="builder-hint">
              Choose a base, sauce and cheese to continue.
            </p>
          )}

          {added && (
            <p className="builder-added">
              Added to your tray. <Link to="/tray">View tray</Link>
            </p>
          )}
        </aside>
      </div>
    </div>
  )
}

export default BuildPizza