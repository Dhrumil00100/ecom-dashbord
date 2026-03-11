import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useSessionTimer } from '../hooks/useProducts'

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { to: '/products', label: 'Products', icon: '◈' },
  { to: '/cart', label: 'Cart', icon: '◉' },
  { to: '/profile', label: 'Profile', icon: '◎' },
]

export default function Navbar() {
  const { user, logout, getRemainingTime } = useAuth()
  const { itemCount } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const { formatted, remaining } = useSessionTimer(getRemainingTime)
  const isLow = remaining < 60000

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 glass border-b border-white/[0.06] flex items-center px-4 md:px-8 gap-4">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2 mr-6 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white font-black text-sm">S</div>
          <span className="font-bold text-white hidden sm:block tracking-tight">ShopVault</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 flex-1">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                ${location.pathname === link.to
                  ? 'bg-orange-500/15 text-orange-400'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
            >
              <span className="text-base">{link.icon}</span>
              {link.label}
              {link.to === '/cart' && itemCount > 0 && (
                <span className="badge text-[10px] w-4 h-4">{itemCount}</span>
              )}
            </Link>
          ))}
        </div>

        <div className="flex-1 md:flex-none" />

        {/* Session timer */}
        <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors
          ${isLow ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-white/5 border-white/10 text-white/40'}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${isLow ? 'bg-red-400 animate-pulse' : 'bg-green-400'}`} />
          {formatted}
        </div>

        {/* User */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center text-white text-xs font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-white/60 hidden lg:block">{user?.name}</span>
          </div>
          <button onClick={handleLogout} className="btn-ghost text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/10 px-3 py-1.5">
            Logout
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden btn-ghost p-2"
          onClick={() => setMobileOpen(v => !v)}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={`block h-0.5 bg-white/70 transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block h-0.5 bg-white/70 transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 bg-white/70 transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute top-16 left-0 right-0 bg-[#111] border-b border-white/[0.08] p-4 animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col gap-1 mb-4">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
                    ${location.pathname === link.to ? 'bg-orange-500/15 text-orange-400' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                >
                  <span className="text-base">{link.icon}</span>
                  {link.label}
                  {link.to === '/cart' && itemCount > 0 && <span className="badge text-[10px] w-4 h-4 ml-auto">{itemCount}</span>}
                </Link>
              ))}
            </div>
            <div className="flex items-center justify-between px-4 pt-3 border-t border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center text-white text-xs font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-white/60">{user?.name}</span>
              </div>
              <button onClick={handleLogout} className="text-sm text-red-400 hover:text-red-300 font-medium">Logout</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
