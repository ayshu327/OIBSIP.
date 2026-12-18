import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { pizzas } from '../data/pizzas'
import './Menu.css'

function Menu() {
  const { user } = useAuth()
  const { addItem } = useCart()
  const navigate = useNavigate()

  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [inventory, setInventory] = useState([])

  useEffect(() => {
    if (!user) {
      setInventory([])
      return
    }
    api
      .get('/inventory')
      .then((res) => setInventory(res.data))
      .catch(() => setInventory([]))
  }, [user])

  function findItem(category, name) {
    return inventory.find(
      (i) =>
        i.category === category &&
        i.name.toLowerCase() === name.toLowerCase()
    )
  }

  function describe(pizza) {
    if (!pizza.recipe) return { state: 'soon' }
    if (!user) return { state: 'signin' }
    if (inventory.length === 0) return { state: 'loading' }

    const base = findItem('base', pizza.recipe.base)
    const sauce = findItem('sauce', pizza.recipe.sauce)
    const cheese = findItem('cheese', pizza.recipe.cheese)
    const veggies = pizza.recipe.veggies.map((v) => findItem('veggie', v))

    const all = [base, sauce, cheese, ...veggies]
    if (all.some((i) => !i)) return { state: 'missing' }
    if (all.some((i) => i.quantity < 1)) return { state: 'out' }

    return {
      state: 'ready',
      price: all.reduce((sum, i) => sum + i.price, 0),
      custom: {
        base: base._id,
        sauce: sauce._id,
        cheese: cheese._id,
        veggies: veggies.map((v) => v._id),
      },
      ingredients: all.map((i) => i.name).join(' · '),
    }
  }

  function handleAdd(pizza, info) {
    if (info.state === 'signin') {
      navigate('/signin')
      return
    }
    if (info.state !== 'ready') return

    addItem({
      id: `menu-${pizza.id}`,
      name: pizza.name,
      toppings: info.ingredients,
      price: info.price,
      custom: info.custom,
    })
  }

  const visiblePizzas = pizzas.filter((pizza) => {
    const matchesType = filter === 'All' || pizza.type === filter
    const matchesSearch = pizza.name
      .toLowerCase()
      .includes(search.toLowerCase())
    return matchesType && matchesSearch
  })

  return (
    <div className="menu-page">
      <section className="hero">
        <div className="hero-text">
          <p className="hero-tag">
            Wood-Fired Kitchen · Cold-Fermented Sourdough
          </p>
          <h1>Stone-baked pizza, built your way and tracked live.</h1>
          <p className="hero-desc">
            Order our chef-curated Neapolitan varieties or compose your own
            pie step by step—from 48-hour sourdough bases and San Marzano
            tomatoes to fresh vegetables straight from our prep line.
          </p>
          <div className="hero-buttons">
            <Link to="/build" className="btn-red">Build Custom Pizza</Link>
            <a href="#varieties" className="btn-outline">Explore Menu</a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/hero.jpg" alt="Wood-fired Margherita pizza" />
        </div>
      </section>

      <section id="varieties" className="varieties">
        <div className="varieties-header">
          <div>
            <h2>Available Pizza Varieties</h2>
            <p>
              Baked to order at 450°C. Stock availability updates
              automatically with every kitchen order.
            </p>
          </div>

          <div className="controls">
            <div className="filter-tabs">
              {['All', 'Veg', 'Non-Veg'].map((tab) => (
                <button
                  key={tab}
                  className={filter === tab ? 'tab active' : 'tab'}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <input
              type="text"
              className="search-box"
              placeholder="Search varieties..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="pizza-grid">
          {visiblePizzas.map((pizza) => {
            const info = describe(pizza)

            const status =
              info.state === 'out'
                ? 'Out of stock'
                : info.state === 'soon'
                ? 'Coming soon'
                : 'Available'

            const buttonText =
              info.state === 'signin'
                ? 'Sign in to order'
                : info.state === 'soon'
                ? 'Coming soon'
                : info.state === 'out'
                ? 'Out of stock'
                : info.state === 'missing'
                ? 'Unavailable'
                : '+ Add to Tray'

            return (
              <article key={pizza.id} className="pizza-card">
                <div className="pizza-img">
                  <img src={pizza.image} alt={pizza.name} />
                </div>

                <div className="pizza-body">
                  <p className="pizza-meta">
                    {pizza.type} · {pizza.bake} min bake · {status}
                  </p>
                  <h3>{pizza.name}</h3>
                  <p className="pizza-toppings">{pizza.toppings}</p>
                  <p className="pizza-desc">{pizza.description}</p>

                  <div className="pizza-footer">
                    <span className="pizza-price">
                      {info.state === 'ready' ? (
                        `₹${info.price}`
                      ) : (
                        <span className="price-note">
                          {info.state === 'signin'
                            ? 'Sign in for price'
                            : '—'}
                        </span>
                      )}
                    </span>
                    <button
                      className="add-btn"
                      disabled={
                        info.state === 'soon' ||
                        info.state === 'out' ||
                        info.state === 'missing' ||
                        info.state === 'loading'
                      }
                      onClick={() => handleAdd(pizza, info)}
                    >
                      {buttonText}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Menu