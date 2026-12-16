import { useState } from 'react'
import { Link } from 'react-router-dom'
import { pizzas } from '../data/pizzas'
import './Menu.css'
import { useCart } from '../context/CartContext'

function Menu() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const { addItem } = useCart()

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
          {visiblePizzas.map((pizza) => (
            <article key={pizza.id} className="pizza-card">
              <div className="pizza-img">
                <img src={pizza.image} alt={pizza.name} />
              </div>

              <div className="pizza-body">
                <p className="pizza-meta">
                  {pizza.type} · {pizza.bake} min bake · Available
                </p>
                <h3>{pizza.name}</h3>
                <p className="pizza-toppings">{pizza.toppings}</p>
                <p className="pizza-desc">{pizza.description}</p>

                <div className="pizza-footer">
                  <span className="pizza-price">₹{pizza.price}</span>
                                    <button className="add-btn" onClick={() => addItem(pizza)}>
                    + Add to Tray
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Menu