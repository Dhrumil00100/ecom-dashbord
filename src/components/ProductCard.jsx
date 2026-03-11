import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { addToCart, isInCart } = useCart()
  const inCart = isInCart(product.id)

  const handleAdd = () => {
    if (inCart) return
    addToCart(product)
    toast.success(`${product.title.slice(0, 25)}... added to cart`, { duration: 2000 })
  }

  const rating = product.rating || 0
  const stars = Math.round(rating)

  return (
    <div className="card group flex flex-col overflow-hidden hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5">
      {/* Image */}
      <div className="relative aspect-square bg-white/5 overflow-hidden">
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.discountPercentage > 0 && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
            -{Math.round(product.discountPercentage)}%
          </div>
        )}
        {inCart && (
          <div className="absolute top-3 right-3 bg-green-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
            In Cart
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <p className="text-[10px] text-orange-400/80 font-semibold uppercase tracking-wider mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-white/90 line-clamp-2 leading-snug">{product.title}</h3>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <span key={s} className={`text-xs ${s <= stars ? 'text-amber-400' : 'text-white/15'}`}>★</span>
            ))}
          </div>
          <span className="text-[11px] text-white/30">({product.stock})</span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          <div>
            <span className="text-xl font-bold text-white">${product.price}</span>
          </div>
          <button
            onClick={handleAdd}
            disabled={inCart}
            className={`text-sm font-semibold px-3 py-1.5 rounded-xl transition-all duration-200 active:scale-95
              ${inCart
                ? 'bg-green-500/15 text-green-400 cursor-default'
                : 'bg-orange-500 hover:bg-orange-400 text-white'
              }`}
          >
            {inCart ? '✓ Added' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
