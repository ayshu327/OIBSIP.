import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('tray')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('tray', JSON.stringify(items))
  }, [items])

      function addItem(pizza, amount = 1) {
    setItems((current) => {
      const existing = current.find((item) => item.id === pizza.id)
      if (existing) {
        return current.map((item) =>
          item.id === pizza.id ? { ...item, qty: item.qty + amount } : item
        )
      }
      return [...current, { ...pizza, qty: amount }]
    })
  }

  function changeQty(id, amount) {
    setItems((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + amount } : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  function removeItem(id) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  function clearTray() {
    setItems([])
  }

  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <CartContext.Provider
      value={{ items, count, total, addItem, changeQty, removeItem, clearTray }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}