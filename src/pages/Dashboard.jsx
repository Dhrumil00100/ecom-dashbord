import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useSessionTimer } from '../hooks/useProducts'

const StatCard = ({ icon, label, value, sub, color, to }) => (
  <Link to={to} className="card p-6 flex items-start gap-4 hover:border-white/10 transition-all duration-200 hover:-translate-y-0.5 group">
    <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-2xl flex-shrink-0`}>
      {icon}
    </div>
    <div>
      <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
      {sub && <p className="text-white/30 text-xs mt-0.5">{sub}</p>}
    </div>
    <div className="ml-auto text-white/20 group-hover:text-white/50 transition-colors text-lg mt-1">→</div>
  </Link>
)

export default function Dashboard() {
  const { user, getRemainingTime } = useAuth()
  const { items, total, itemCount } = useCart()
  const { formatted, remaining } = useSessionTimer(getRemainingTime)
  const isLow = remaining < 60000

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 animate-fade-in">
      {/* Hero */}
      <div className="mb-10">
        <p className="text-white/40 text-sm mb-1">{greeting} 👋</p>
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-3">
          Welcome back, <span className="text-gradient">{user?.name?.split(' ')[0]}</span>
        </h1>
        <p className="text-white/30 text-sm">Here's what's happening with your store today.</p>
      </div>

      {/* Session warning */}
      {isLow && (
        <div className="mb-8 px-5 py-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 animate-fade-in">
          <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <p className="text-red-300 text-sm font-medium">
            Your session expires in <span className="font-bold">{formatted}</span>. Save your work!
          </p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard icon="🛍️" label="Cart Items" value={itemCount} sub={`${items.length} unique products`} color="bg-orange-500/10" to="/cart" />
        <StatCard icon="💰" label="Cart Total" value={`$${total.toFixed(2)}`} sub="Current basket value" color="bg-amber-500/10" to="/cart" />
        <StatCard icon="⏱️" label="Session" value={formatted} sub={isLow ? "Expiring soon!" : "Time remaining"} color={isLow ? "bg-red-500/10" : "bg-green-500/10"} to="/profile" />
        <StatCard icon="◈" label="Products" value="Explore" sub="Browse our catalog" color="bg-blue-500/10" to="/products" />
      </div>

      {/* Quick actions */}
      <div className="mb-10">
        <h2 className="text-lg font-semibold text-white/80 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link to="/products" className="card p-6 hover:border-orange-500/30 hover:bg-orange-500/5 transition-all duration-200 group">
            <div className="text-3xl mb-3">◈</div>
            <h3 className="font-semibold text-white mb-1 group-hover:text-orange-400 transition-colors">Browse Products</h3>
            <p className="text-white/30 text-xs">Explore our full catalog with search & filter</p>
          </Link>
          <Link to="/cart" className="card p-6 hover:border-orange-500/30 hover:bg-orange-500/5 transition-all duration-200 group">
            <div className="text-3xl mb-3">◉</div>
            <h3 className="font-semibold text-white mb-1 group-hover:text-orange-400 transition-colors">View Cart</h3>
            <p className="text-white/30 text-xs">{itemCount > 0 ? `${itemCount} item(s) worth $${total.toFixed(2)}` : 'Your cart is empty'}</p>
          </Link>
          <Link to="/profile" className="card p-6 hover:border-orange-500/30 hover:bg-orange-500/5 transition-all duration-200 group">
            <div className="text-3xl mb-3">◎</div>
            <h3 className="font-semibold text-white mb-1 group-hover:text-orange-400 transition-colors">Edit Profile</h3>
            <p className="text-white/30 text-xs">Update your name, email, or password</p>
          </Link>
        </div>
      </div>

      {/* Recent cart */}
      {items.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white/80">Recent Cart Items</h2>
            <Link to="/cart" className="text-orange-400 hover:text-orange-300 text-sm font-medium">View all →</Link>
          </div>
          <div className="card overflow-hidden">
            {items.slice(0, 4).map((item, i) => (
              <div key={item.id} className={`flex items-center gap-4 p-4 ${i < items.slice(0,4).length - 1 ? 'border-b border-white/[0.04]' : ''}`}>
                <div className="w-12 h-12 bg-white/5 rounded-xl overflow-hidden shrink-0">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain p-1" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/80 truncate">{item.title}</p>
                  <p className="text-xs text-white/30">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold text-white shrink-0">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
