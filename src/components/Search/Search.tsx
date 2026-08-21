'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { products, searchProducts, Product } from '../../data/products'

interface SearchProps {
  isOpen: boolean
  onClose: () => void
  onSearch: (query: string) => void
}

export function Search({ isOpen, onClose, onSearch }: SearchProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    category: '',
    priceRange: [0, 2000] as [number, number],
    rating: 0,
    inStock: true,
  })
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
      setQuery('')
      setResults([])
      setSelectedIndex(-1)
    }
  }, [isOpen])

  useEffect(() => {
    if (query.length >= 2) {
      const filtered = searchProducts(query)
      setResults(filtered.slice(0, 8))
      setSelectedIndex(-1)
    } else {
      setResults([])
    }
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => Math.max(prev - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (selectedIndex >= 0 && results[selectedIndex]) {
        navigate(`/product/${results[selectedIndex].id}`)
        onClose()
      } else if (query.trim()) {
        onSearch(query)
        onClose()
      }
    }
  }

  const handleResultClick = (product: Product) => {
    navigate(`/product/${product.id}`)
    onClose()
  }

  const recentSearches = ['Wireless Headphones', 'Mechanical Keyboard', 'Running Shoes', 'Smart Watch']
  const trendingProducts = products.filter(p => p.isFeatured).slice(0, 4)

  const filteredResults = results.filter(product => {
    if (filters.category && product.category.toLowerCase() !== filters.category.toLowerCase()) return false
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false
    if (product.rating < filters.rating) return false
    if (filters.inStock && !product.inStock) return false
    return true
  })

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-4xl z-50 px-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-title"
          >
            <div className="glass-strong rounded-2xl shadow-2xl overflow-hidden border border-dark-700/50">
              <div className="p-6 border-b border-dark-800">
                <div className="relative">
                  <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search products, categories, brands..."
                    className="w-full pl-12 pr-16 py-4 bg-dark-900/50 border border-dark-700 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
                    autoComplete="off"
                    id="search-title"
                  />
                  {query && (
                    <button
                      onClick={() => setQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-dark-400 hover:text-white"
                      aria-label="Clear search"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between mt-4">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      showFilters 
                        ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30' 
                        : 'text-dark-400 hover:text-white hover:bg-dark-800/50'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                    Filters
                    {Object.values(filters).some(v => v !== '' && v !== 0 && v !== true && (Array.isArray(v) ? v[0] !== 0 || v[1] !== 2000 : false)) && (
                      <span className="w-2 h-2 rounded-full bg-primary-500" />
                    )}
                  </button>

                  <button
                    onClick={onClose}
                    className="p-2 rounded-xl hover:bg-dark-800/50 text-dark-400 hover:text-white transition-colors"
                    aria-label="Close search"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-6 border-b border-dark-800 bg-dark-900/30"
                  >
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <label className="block text-sm font-medium text-dark-400 mb-2">Category</label>
                        <select
                          value={filters.category}
                          onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                          className="input-field"
                        >
                          <option value="">All Categories</option>
                          <option value="Electronics">Electronics</option>
                          <option value="Fashion">Fashion</option>
                          <option value="Shoes">Shoes</option>
                          <option value="Watches">Watches</option>
                          <option value="Accessories">Accessories</option>
                          <option value="Gaming">Gaming</option>
                          <option value="Home">Home</option>
                          <option value="Beauty">Beauty</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-dark-400 mb-2">Price Range</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            value={filters.priceRange[0]}
                            onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [parseInt(e.target.value) || 0, prev.priceRange[1]] }))}
                            className="input-field w-24"
                            placeholder="Min"
                          />
                          <span className="text-dark-500">-</span>
                          <input
                            type="number"
                            value={filters.priceRange[1]}
                            onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], parseInt(e.target.value) || 2000] }))}
                            className="input-field w-24"
                            placeholder="Max"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-dark-400 mb-2">Min Rating</label>
                        <select
                          value={filters.rating}
                          onChange={(e) => setFilters(prev => ({ ...prev, rating: parseFloat(e.target.value) }))}
                          className="input-field"
                        >
                          <option value={0}>Any Rating</option>
                          <option value={4}>4★ & Up</option>
                          <option value={3.5}>3.5★ & Up</option>
                          <option value={3}>3★ & Up</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-dark-400 mb-2">Availability</label>
                        <select
                          value={String(filters.inStock)}
                          onChange={(e) => setFilters(prev => ({ ...prev, inStock: e.target.value === 'true' }))}
                          className="input-field"
                        >
                          <option value="true">In Stock Only</option>
                          <option value="false">All Products</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end mt-4">
                      <button
                        onClick={() => setFilters({ category: '', priceRange: [0, 2000], rating: 0, inStock: true })}
                        className="text-sm text-primary-400 hover:text-primary-300"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="p-6 max-h-[60vh] overflow-y-auto">
                {query.length === 0 ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Recent Searches
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((search) => (
                          <motion.button
                            key={search}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => { setQuery(search); handleResultClick(products.find(p => p.name.toLowerCase().includes(search.toLowerCase()))!) }}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-900/50 border border-dark-700 hover:border-primary-500/30 text-dark-400 hover:text-white transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {search}
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <svg className="w-6 h-6 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        Trending Now
                      </h3>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {trendingProducts.map((product) => (
                          <motion.button
                            key={product.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleResultClick(product)}
                            className="flex gap-4 p-4 bg-dark-900/50 rounded-xl border border-dark-700 hover:border-primary-500/30 transition-colors text-left"
                          >
                            <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-dark-800">
                              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-white truncate">{product.name}</h4>
                              <p className="text-sm text-dark-500 mt-1">{product.category}</p>
                              <div className="mt-2 flex items-center gap-2">
                                <span className="font-semibold text-white">${product.price}</span>
                                <div className="flex items-center gap-1 text-amber-400">
                                  <svg className="w-4 h-4 fill-current" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                  <span className="text-sm font-medium">{product.rating}</span>
                                </div>
                              </div>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : filteredResults.length > 0 ? (
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white mb-4">
                      Found {filteredResults.length} product{filteredResults.length !== 1 ? 's' : ''}
                    </h3>
                    <ul className="space-y-2" role="listbox">
                      {filteredResults.map((product, index) => (
                        <motion.li
                          key={product.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.03 }}
                          className={`relative flex items-center gap-4 p-3 rounded-xl transition-colors ${
                            selectedIndex === index 
                              ? 'bg-primary-500/10 border border-primary-500/30' 
                              : 'hover:bg-dark-800/50'
                          }`}
                          role="option"
                          aria-selected={selectedIndex === index}
                          onClick={() => handleResultClick(product)}
                          onMouseEnter={() => setSelectedIndex(index)}
                        >
                          <div className="relative w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden bg-dark-800">
                            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-white truncate">{product.name}</h4>
                            <p className="text-sm text-dark-500">{product.category}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-white">${product.price}</p>
                            <div className="flex items-center gap-1 text-amber-400">
                              <svg className="w-3 h-3 fill-current" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                              <span className="text-xs font-medium">{product.rating}</span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </ul>
                    {filteredResults.length === 0 && (
                      <div className="text-center py-12 text-dark-500">
                        <p>No products match your filters</p>
                        <button 
                          onClick={() => setFilters({ category: '', priceRange: [0, 2000], rating: 0, inStock: true })}
                          className="mt-2 text-primary-400 hover:text-primary-300 text-sm"
                        >
                          Clear filters
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12 text-dark-500">
                    <svg className="w-16 h-16 mx-auto mb-4 text-dark-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <p className="text-lg">No products found for "{query}"</p>
                    <p className="mt-2 text-sm">Try different keywords or check your filters</p>
                  </div>
                )}
              </div>

              <div className="px-6 py-4 border-t border-dark-800 flex items-center justify-between">
                <p className="text-sm text-dark-500">
                  Press <kbd className="px-2 py-0.5 bg-dark-800 rounded text-white font-mono text-xs ml-1 mr-1">Enter</kbd> to search 
                  <kbd className="px-2 py-0.5 bg-dark-800 rounded text-white font-mono text-xs ml-1 mr-1">Esc</kbd> to close
                </p>
                {query.trim() && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { onSearch(query); onClose() }}
                    className="btn-primary px-6"
                  >
                    View All Results
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}