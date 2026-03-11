import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [items, setItems] = useState([])

  const cartKey = user ? `shopvault_cart_${user.id}` : null

  // Load cart for user
  useEffect(() => {
    if (!cartKey) { setItems([]); return }
    try {
      const saved = JSON.parse(localStorage.getItem(cartKey) || '[]')
      setItems(saved)
    } catch {
      setItems([])
    }
  }, [cartKey])

  // Persist cart
  useEffect(() => {
    if (!cartKey) return
    localStorage.setItem(cartKey, JSON.stringify(items))
  }, [items, cartKey])

  const addToCart = (product) => {
    setItems(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) return prev // prevent duplicates
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }

  const updateQuantity = (id, delta) => {
    setItems(prev =>
      prev.map(i => {
        if (i.id !== id) return i
        const newQty = i.quantity + delta
        return newQty < 1 ? null : { ...i, quantity: newQty }
      }).filter(Boolean)
    )
  }

  const clearCart = () => setItems([])

  const isInCart = (id) => items.some(i => i.id === id)

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, isInCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
