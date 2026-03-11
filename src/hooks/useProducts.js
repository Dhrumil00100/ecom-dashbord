import { useState, useEffect } from 'react'

// Hook for products with search & pagination
export function useProducts({ search = '', category = '', limit = 20, page = 1 } = {}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    const skip = (page - 1) * limit
    let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
    if (search) url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
    else if (category) url = `https://dummyjson.com/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`

    fetch(url)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch products')
        return r.json()
      })
      .then(data => {
        if (cancelled) return
        const fetched = data.products || []
        setProducts(prev => page === 1 ? fetched : [...prev, ...fetched])
        setHasMore((data.skip + data.limit) < data.total)
        setLoading(false)
      })
      .catch(err => {
        if (cancelled) return
        setError(err.message)
        setLoading(false)
      })

    return () => { cancelled = true }
  }, [search, category, limit, page])

  return { products, loading, error, hasMore }
}

// Hook for categories
export function useCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then(r => r.json())
      .then(data => {
        setCategories(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { categories, loading }
}

// Session countdown hook
export function useSessionTimer(getRemainingTime, onExpire) {
  const [remaining, setRemaining] = useState(getRemainingTime())

  useEffect(() => {
    const interval = setInterval(() => {
      const r = getRemainingTime()
      setRemaining(r)
      if (r <= 0) onExpire?.()
    }, 1000)
    return () => clearInterval(interval)
  }, [getRemainingTime, onExpire])

  const minutes = Math.floor(remaining / 60000)
  const seconds = Math.floor((remaining % 60000) / 1000)
  return { remaining, minutes, seconds, formatted: `${minutes}:${seconds.toString().padStart(2, '0')}` }
}
