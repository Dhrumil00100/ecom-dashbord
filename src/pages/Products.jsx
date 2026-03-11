import { useState, useEffect, useRef } from 'react'
import ProductCard from '../components/ProductCard'
import { useCategories } from '../hooks/useProducts'

const LIMIT = 12

export default function Products() {
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const observerRef = useRef(null)
  const loaderRef = useRef(null)
  const { categories } = useCategories()

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => { setDebouncedSearch(search); setPage(1); setProducts([]) }, 400)
    return () => clearTimeout(t)
  }, [search])

  useEffect(() => { setPage(1); setProducts([]) }, [category])

  // Fetch
  useEffect(() => {
    let cancelled = false
    const isFirst = page === 1
    if (isFirst) setLoading(true); else setLoadingMore(true)
    setError(null)

    const skip = (page - 1) * LIMIT
    let url = `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`
    if (debouncedSearch) url = `https://dummyjson.com/products/search?q=${encodeURIComponent(debouncedSearch)}&limit=${LIMIT}&skip=${skip}`
    else if (category) url = `https://dummyjson.com/products/category/${encodeURIComponent(category)}?limit=${LIMIT}&skip=${skip}`

    fetch(url)
      .then(r => { if (!r.ok) throw new Error('Failed to load products'); return r.json() })
      .then(data => {
        if (cancelled) return
        const fetched = data.products || []
        setProducts(prev => page === 1 ? fetched : [...prev, ...fetched])
        setHasMore((data.skip + data.limit) < data.total)
        setLoading(false); setLoadingMore(false)
      })
      .catch(err => { if (!cancelled) { setError(err.message); setLoading(false); setLoadingMore(false) } })

    return () => { cancelled = true }
  }, [debouncedSearch, category, page])

  // Infinite scroll
  useEffect(() => {
    if (!loaderRef.current || !hasMore || loadingMore) return
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore && !loadingMore) setPage(p => p + 1)
    }, { threshold: 0.5 })
    observerRef.current.observe(loaderRef.current)
    return () => observerRef.current?.disconnect()
  }, [hasMore, loadingMore])

  const SkeletonCard = () => (
    <div className="card overflow-hidden animate-pulse">
      <div className="aspect-square bg-white/5" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-white/5 rounded w-1/3" />
        <div className="h-4 bg-white/5 rounded w-full" />
        <div className="h-4 bg-white/5 rounded w-3/4" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-6 bg-white/5 rounded w-1/4" />
          <div className="h-8 bg-white/5 rounded w-1/4" />
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">Products</h1>
        <p className="text-white/30 text-sm">Browse our full catalog</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm">🔍</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="input-field pl-10 w-full"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 text-lg leading-none">×</button>
          )}
        </div>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={typeof cat === 'string' ? cat : cat.slug} value={typeof cat === 'string' ? cat : cat.slug}>
              {typeof cat === 'string' ? cat : cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Error */}
      {error && (
        <div className="card p-8 text-center mb-8">
          <p className="text-red-400 mb-4">⚠️ {error}</p>
          <button onClick={() => { setPage(1); setProducts([]) }} className="btn-primary">Try Again</button>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : products.length === 0 && !loading ? (
        <div className="card p-16 text-center">
          <p className="text-5xl mb-4">🔍</p>
          <h3 className="text-white font-semibold text-lg mb-2">No products found</h3>
          <p className="text-white/30 text-sm">Try a different search term or category</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>

          {/* Load more / infinite scroll trigger */}
          <div ref={loaderRef} className="mt-8 flex justify-center">
            {loadingMore && (
              <div className="flex items-center gap-3 text-white/40 text-sm">
                <div className="w-5 h-5 rounded-full border-2 border-orange-500/40 border-t-orange-500 animate-spin" />
                Loading more...
              </div>
            )}
            {!hasMore && products.length > 0 && (
              <p className="text-white/20 text-sm py-4">All products loaded ({products.length} total)</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
