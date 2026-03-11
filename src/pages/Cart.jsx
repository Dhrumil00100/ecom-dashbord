import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, total, itemCount } = useCart()

  const handleRemove = (item) => {
    removeFromCart(item.id)
    toast.success(`${item.title.slice(0,25)}... removed`, { duration: 1500 })
  }

  const handleClear = () => {
    clearCart()
    toast('Cart cleared', { icon: '🗑️', duration: 2000 })
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-10 animate-fade-in">
        <h1 className="text-3xl font-bold text-white mb-10 tracking-tight">Your Cart</h1>
        <div className="card p-16 flex flex-col items-center text-center">
          <div className="text-7xl mb-6 opacity-30">◉</div>
          <h3 className="text-xl font-semibold text-white/60 mb-2">Your cart is empty</h3>
          <p className="text-white/30 text-sm mb-8">Add some products to get started</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Your Cart</h1>
          <p className="text-white/30 text-sm mt-1">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={handleClear} className="btn-ghost text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/10">
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          {items.map(item => (
            <div key={item.id} className="card p-4 flex items-center gap-4 hover:border-white/10 transition-colors">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-xl overflow-hidden shrink-0">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain p-2" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-orange-400/80 font-semibold uppercase tracking-wider mb-0.5">{item.category}</p>
                <h3 className="text-sm font-semibold text-white/90 line-clamp-1 mb-1">{item.title}</h3>
                <p className="text-xs text-white/30">${item.price} each</p>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all flex items-center justify-center text-sm font-bold"
                >
                  −
                </button>
                <span className="w-6 text-center text-sm font-bold text-white">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all flex items-center justify-center text-sm font-bold"
                >
                  +
                </button>
              </div>

              <div className="text-right shrink-0 ml-2">
                <p className="text-base font-bold text-white">${(item.price * item.quantity).toFixed(2)}</p>
                <button
                  onClick={() => handleRemove(item)}
                  className="text-xs text-red-400/60 hover:text-red-400 transition-colors mt-0.5"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-lg font-bold text-white mb-6">Order Summary</h2>

            <div className="flex flex-col gap-3 mb-6 text-sm">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-white/50">
                  <span className="truncate mr-4 flex-1">{item.title.slice(0, 20)}... ×{item.quantity}</span>
                  <span className="shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.06] pt-4 mb-6 flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-white/50">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Shipping</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="flex justify-between text-white font-bold text-base mt-2 pt-2 border-t border-white/[0.06]">
                <span>Total</span>
                <span className="text-gradient">${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn-primary w-full py-3 text-base" onClick={() => toast.success('Checkout coming soon!')}>
              Checkout — ${total.toFixed(2)}
            </button>

            <Link to="/products" className="block text-center text-sm text-white/30 hover:text-white/60 mt-4 transition-colors">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
