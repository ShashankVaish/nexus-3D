'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { products, categories, searchProducts } from '../../data/products'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { Filters } from '../../components/Filters/Filters'
import { Navbar } from '../../components/Navbar/Navbar'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { Footer } from '../../components/Footer/Footer'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'

type SortOption = 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating' | 'discount'

interface FilterState {
  category: string
  priceRange: [number, number]
  rating: number
  inStock: boolean
  sortBy: SortOption
  searchQuery: string
  viewMode: 'grid' | 'list'
}

const initialFilters: FilterState = {
  category: '',
  priceRange: [0, 2000],
  rating: 0,
  inStock: true,
  sortBy: 'featured',
  searchQuery: '',
  viewMode: 'grid',
}

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { isOpen: cartOpen, closeCart } = useCart()
  const { isOpen: searchOpen, closeSearch } = useSearch()
  
  const [filters, setFilters] = useState<FilterState>(() => {
    const params = new URLSearchParams(window.location.search)
    return {
      ...initialFilters,
      category: params.get('category') || '',
      searchQuery: params.get('q') || '',
      sortBy: (params.get('sort') as SortOption) || 'featured',
    }
  })

  const [filteredProducts, setFilteredProducts] = useState(products)
  const [displayedCount, setDisplayedCount] = useState(12)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.category) params.set('category', filters.category)
    if (filters.searchQuery) params.set('q', filters.searchQuery)
    if (filters.sortBy !== 'featured') params.set('sort', filters.sortBy)
    setSearchParams(params, { replace: true })
  }, [filters.category, filters.searchQuery, filters.sortBy, setSearchParams])

  useEffect(() => {
    let result = [...products]

    if (filters.searchQuery) {
      result = searchProducts(filters.searchQuery)
    }

    if (filters.category) {
      result = result.filter(p => p.category.toLowerCase() === filters.category.toLowerCase())
    }

    result = result.filter(p => {
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false
      if (p.rating < filters.rating) return false
      if (filters.inStock && !p.inStock) return false
      return true
    })

    switch (filters.sortBy) {
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'discount':
        result.sort((a, b) => (b.discount || 0) - (a.discount || 0))
        break
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
    }

    setFilteredProducts(result)
    setDisplayedCount(12)
  }, [filters])

  const handleLoadMore = () => {
    setLoading(true)
    setTimeout(() => {
      setDisplayedCount(prev => prev + 12)
      setLoading(false)
    }, 500)
  }

  const hasMore = displayedCount < filteredProducts.length
  const displayedProducts = filteredProducts.slice(0, displayedCount)

  const handleFiltersChange = (newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
    setDisplayedCount(12)
  }

  const handleClearFilters = () => {
    setFilters(initialFilters)
    setDisplayedCount(12)
  }

  const categoryName = filters.category 
    ? categories.find(c => c.id === filters.category)?.name 
    : 'All Products'

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-16 lg:pt-20">
        <div className="section-container py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <nav className="flex items-center gap-2 text-sm text-dark-500 mb-4" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              <span className="text-white font-medium">{categoryName}</span>
            </nav>
            <h1 className="heading-lg text-white">
              {filters.searchQuery ? `Results for "${filters.searchQuery}"` : categoryName}
            </h1>
            <p className="text-dark-400 mt-2">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            <Filters
              filters={filters}
              onFiltersChange={handleFiltersChange}
              productCount={filteredProducts.length}
              onClearFilters={handleClearFilters}
            />

            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 p-4 glass-strong rounded-xl border border-dark-700/50">
                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="text-sm text-dark-500">Sort by:</label>
                  <select
                    id="sort"
                    value={filters.sortBy}
                    onChange={(e) => handleFiltersChange({ sortBy: e.target.value as SortOption })}
                    className="input-field w-auto px-4 py-2 text-sm"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="discount">Biggest Discount</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, viewMode: 'grid' }))}
                    className={`p-2 rounded-lg transition-colors ${filters.viewMode === 'grid' ? 'bg-primary-500/20 text-primary-400' : 'text-dark-400 hover:text-white hover:bg-dark-800/50'}`}
                    aria-label="Grid view"
                    aria-pressed={filters.viewMode === 'grid'}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                  </button>
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, viewMode: 'list' }))}
                    className={`p-2 rounded-lg transition-colors ${filters.viewMode === 'list' ? 'bg-primary-500/20 text-primary-400' : 'text-dark-400 hover:text-white hover:bg-dark-800/50'}`}
                    aria-label="List view"
                    aria-pressed={filters.viewMode === 'list'}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-20"
                >
                  <svg className="w-20 h-20 mx-auto mb-6 text-dark-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">No products found</h3>
                  <p className="text-dark-500 mb-6">Try adjusting your filters or search terms</p>
                  <button
                    onClick={handleClearFilters}
                    className="btn-secondary"
                  >
                    Clear All Filters
                  </button>
                </motion.div>
              ) : (
                <>
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={filters.viewMode}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={filters.viewMode === 'grid' 
                        ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                        : 'space-y-4'
                      }
                      role="list"
                      aria-label="Products"
                    >
                      {displayedProducts.map((product, index) => (
                        <ProductCard 
                          key={product.id} 
                          product={product} 
                          variant={filters.viewMode === 'list' ? 'compact' : 'default'}
                          index={index}
                        />
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  {hasMore && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center mt-12"
                    >
                      <button
                        onClick={handleLoadMore}
                        disabled={loading}
                        className="btn-secondary px-12 py-4"
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                            Loading...
                          </span>
                        ) : (
                          `Load More (${Math.min(displayedCount + 12, filteredProducts.length)} of ${filteredProducts.length})`
                        )}
                      </button>
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <CartSlideOut isOpen={cartOpen} onClose={closeCart} />
      <Search 
        isOpen={searchOpen} 
        onClose={closeSearch} 
        onSearch={(query) => { 
          setFilters(prev => ({ ...prev, searchQuery: query }))
          closeSearch()
        }} 
      />
    </div>
  )
}