'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { categories } from '../../data/products'

interface FiltersProps {
  filters: {
    category: string
    priceRange: [number, number]
    rating: number
    inStock: boolean
    sortBy: string
  }
  onFiltersChange: (filters: any) => void
  productCount: number
  onClearFilters: () => void
}

export function Filters({ filters, onFiltersChange, productCount, onClearFilters }: FiltersProps) {
  const [expanded, setExpanded] = useState<string[]>(['category', 'price'])
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleExpand = (section: string) => {
    setExpanded(prev => prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section])
  }

  const hasActiveFilters = filters.category || filters.priceRange[0] > 0 || filters.priceRange[1] < 2000 || filters.rating > 0 || !filters.inStock

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setMobileOpen(true)}
        className={`lg:hidden w-full btn-secondary flex items-center justify-center gap-2 ${hasActiveFilters ? 'border-primary-500/50 text-primary-400' : ''}`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
        Filters
        {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-primary-500" />}
        <span className="text-sm text-dark-500">({productCount})</span>
      </motion.button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-dark-950 border-l border-dark-800 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-dark-800">
                <h2 className="font-display text-xl font-bold">Filters</h2>
                <button onClick={() => setMobileOpen(false)} className="p-2 rounded-xl hover:bg-dark-800/50 text-dark-400 hover:text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="p-4 overflow-y-auto h-[calc(100%-80px)]">
                <FilterContent 
                  filters={filters} 
                  onFiltersChange={onFiltersChange} 
                  expanded={expanded} 
                  toggleExpand={toggleExpand}
                  onClearFilters={onClearFilters}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <aside className="hidden lg:block w-72 flex-shrink-0">
        <FilterContent 
          filters={filters} 
          onFiltersChange={onFiltersChange} 
          expanded={expanded} 
          toggleExpand={toggleExpand}
          onClearFilters={onClearFilters}
          isSidebar
        />
      </aside>
    </>
  )
}

function FilterContent({ 
  filters, 
  onFiltersChange, 
  expanded, 
  toggleExpand, 
  onClearFilters,
  isSidebar = false
}: {
  filters: any
  onFiltersChange: (filters: any) => void
  expanded: string[]
  toggleExpand: (section: string) => void
  onClearFilters: () => void
  isSidebar?: boolean
}) {
  const hasActiveFilters = filters.category || filters.priceRange[0] > 0 || filters.priceRange[1] < 2000 || filters.rating > 0 || !filters.inStock

  return (
    <div className={`${isSidebar ? 'sticky top-24' : ''} glass-strong rounded-2xl p-4 border border-dark-700/50`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg font-semibold">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-primary-400 hover:text-primary-300 hidden lg:block"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-4">
        <FilterSection 
          title="Category" 
          key="category"
          expanded={expanded.includes('category')}
          onToggle={() => toggleExpand('category')}
        >
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  value={cat.id}
                  checked={filters.category === cat.id}
                  onChange={(e) => onFiltersChange({ ...filters, category: e.target.value })}
                  className="w-4 h-4 accent-primary-500 border-dark-600 focus:ring-primary-500"
                />
                <span className="text-dark-300 group-hover:text-white transition-colors">{cat.name}</span>
                <span className="ml-auto text-dark-500 text-sm">{cat.count}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection 
          title="Price Range" 
          key="price"
          expanded={expanded.includes('price')}
          onToggle={() => toggleExpand('price')}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={filters.priceRange[0]}
                onChange={(e) => onFiltersChange({ ...filters, priceRange: [Math.max(0, parseInt(e.target.value) || 0), filters.priceRange[1]] })}
                className="input-field w-20"
                placeholder="Min"
                min={0}
                max={2000}
              />
              <span className="text-dark-500">-</span>
              <input
                type="number"
                value={filters.priceRange[1]}
                onChange={(e) => onFiltersChange({ ...filters, priceRange: [filters.priceRange[0], Math.min(2000, parseInt(e.target.value) || 2000)] })}
                className="input-field w-20"
                placeholder="Max"
                min={0}
                max={2000}
              />
            </div>
            <div className="space-y-2">
              {[
                { label: 'Under $50', range: [0, 50] },
                { label: '$50 - $100', range: [50, 100] },
                { label: '$100 - $250', range: [100, 250] },
                { label: '$250 - $500', range: [250, 500] },
                { label: '$500+', range: [500, 2000] },
              ].map((range) => (
                <label key={range.label} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="priceRange"
                    checked={filters.priceRange[0] === range.range[0] && filters.priceRange[1] === range.range[1]}
                    onChange={() => onFiltersChange({ ...filters, priceRange: range.range })}
                    className="w-4 h-4 accent-primary-500 border-dark-600 focus:ring-primary-500"
                  />
                  <span className="text-dark-300 group-hover:text-white transition-colors">{range.label}</span>
                </label>
              ))}
            </div>
          </div>
        </FilterSection>

        <FilterSection 
          title="Rating" 
          key="rating"
          expanded={expanded.includes('rating')}
          onToggle={() => toggleExpand('rating')}
        >
          <div className="space-y-2">
            {[
              { label: '4★ & Up (4.0+)', value: 4 },
              { label: '3.5★ & Up (3.5+)', value: 3.5 },
              { label: '3★ & Up (3.0+)', value: 3 },
              { label: 'Any Rating', value: 0 },
            ].map((rating) => (
              <label key={rating.value} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="rating"
                  value={rating.value}
                  checked={filters.rating === rating.value}
                  onChange={(e) => onFiltersChange({ ...filters, rating: parseFloat(e.target.value) })}
                  className="w-4 h-4 accent-primary-500 border-dark-600 focus:ring-primary-500"
                />
                <span className="text-dark-300 group-hover:text-white transition-colors flex items-center gap-1">
                  {rating.label}
                  {rating.value > 0 && (
                    <span className="flex items-center gap-0.5 text-amber-400">
                      <svg className="w-3 h-3 fill-current" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      {rating.value}+
                    </span>
                  )}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection 
          title="Availability" 
          key="availability"
          expanded={expanded.includes('availability')}
          onToggle={() => toggleExpand('availability')}
        >
          <div className="space-y-2">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.inStock}
                onChange={(e) => onFiltersChange({ ...filters, inStock: e.target.checked })}
                className="w-4 h-4 accent-primary-500 border-dark-600 rounded focus:ring-primary-500"
              />
              <span className="text-dark-300 group-hover:text-white transition-colors">In Stock Only</span>
            </label>
          </div>
        </FilterSection>

        <FilterSection 
          title="Sort By" 
          key="sort"
          expanded={true}
          onToggle={() => {}}
        >
          <select
            value={filters.sortBy}
            onChange={(e) => onFiltersChange({ ...filters, sortBy: e.target.value })}
            className="input-field w-full"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </FilterSection>
      </div>

      {hasActiveFilters && !isSidebar && (
        <button
          onClick={onClearFilters}
          className="w-full mt-6 btn-secondary"
        >
          Clear All Filters
        </button>
      )}
    </div>
  )
}

function FilterSection({ 
  title, 
  children, 
  expanded, 
  onToggle,
  key 
}: { 
  title: string
  children: React.ReactNode
  expanded: boolean
  onToggle: () => void
  key: string
}) {
  return (
    <motion.div key={key} className="border-t border-dark-800 pt-4 first:border-0 first:pt-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-2 text-left"
        aria-expanded={expanded}
      >
        <span className="font-medium text-white">{title}</span>
        <motion.svg
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 text-dark-400 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}