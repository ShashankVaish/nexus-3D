'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Product } from '../../data/products'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { ProductPreview } from './ProductPreview'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'compact' | 'featured'
  index?: number
}

export function ProductCard({ product, variant = 'default', index = 0 }: ProductCardProps) {
  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()
  const [hovered, setHovered] = useState(false)
  const [quickView, setQuickView] = useState(false)

  const inWishlist = isInWishlist(product.id)
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleItem(product)
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setQuickView(true)
  }

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="flex gap-4 p-4 bg-dark-900/50 rounded-xl border border-dark-800 hover:border-primary-500/30 transition-colors"
      >
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-dark-800">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-white truncate">{product.name}</h4>
          <p className="text-sm text-dark-500 mt-1">{product.category}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-semibold text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-dark-500 line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>
        <button
          onClick={handleAddToCart}
          className="p-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white transition-colors"
          aria-label={`Add ${product.name} to cart`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </button>
      </motion.div>
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{ 
        y: -8,
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(90, 98, 255, 0.15)'
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="product-card group"
      style={{ 
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
    >
      <AnimatePresence>
        {discount > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
            className="absolute top-4 left-4 z-10 px-3 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold rounded-full"
          >
            -{discount}%
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {product.isNew && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute top-4 right-4 z-10 px-3 py-1 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-xs font-medium rounded-full"
          >
            New
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative aspect-square overflow-hidden bg-dark-800/50">
        <ProductPreview 
          product={product} 
          hovered={hovered}
          className="w-full h-full"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleWishlist}
            className="w-10 h-10 rounded-xl glass-strong flex items-center justify-center text-dark-400 hover:text-white hover:bg-primary-500/20 transition-colors"
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg 
              className={`w-5 h-5 ${inWishlist ? 'fill-current text-accent-400' : ''}`} 
              fill={inWishlist ? 'currentColor' : 'none'} 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleQuickView}
            className="w-10 h-10 rounded-xl glass-strong flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-800/50 transition-colors"
            aria-label={`Quick view ${product.name}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          </motion.button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary-500/10 text-primary-400">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-sm text-amber-400">
            <svg className="w-4 h-4 fill-current" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            <span className="font-medium text-white">{product.rating}</span>
            <span className="text-dark-500">({product.reviewCount})</span>
          </div>
        </div>

        <h3 className="font-display text-lg font-semibold text-white line-clamp-1 group-hover:text-primary-400 transition-colors">
          {product.name}
        </h3>

        <div className="mt-3 flex items-center gap-3">
          <motion.span
            key={product.price}
            className="font-display text-xl font-bold text-white"
          >
            ${product.price}
          </motion.span>
          {product.originalPrice && (
            <motion.span
              key={product.originalPrice}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-dark-500 line-through"
            >
              ${product.originalPrice}
            </motion.span>
          )}
        </div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="mt-4 w-full btn-primary text-center"
        >
          Add to Cart
        </motion.button>
      </div>

      <AnimatePresence>
        {quickView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/90 backdrop-blur-xl"
            onClick={() => setQuickView(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-strong rounded-2xl shadow-2xl"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 id="quick-view-title" className="font-display text-2xl font-bold text-white">{product.name}</h2>
                    <p className="text-dark-400 mt-1">{product.category}</p>
                  </div>
                  <button
                    onClick={() => setQuickView(false)}
                    className="p-2 rounded-xl hover:bg-dark-800/50 text-dark-400 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>

                <div className="aspect-square rounded-xl bg-dark-800 overflow-hidden mb-6">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-3xl font-bold text-white">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xl text-dark-500 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    <svg className="w-5 h-5 fill-current" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    <span className="font-semibold">{product.rating}</span>
                  </div>
                </div>

                <p className="text-dark-300 mb-6">{product.shortDescription}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm text-dark-400 mb-2">Color</label>
                    <div className="flex gap-2">
                      {product.colors.slice(0, 4).map((c) => (
                        <button
                          key={c}
                          className="w-10 h-10 rounded-xl border-2 border-dark-700 hover:border-primary-500 transition-colors"
                          style={{ backgroundColor: c.toLowerCase().includes('black') ? '#1a1a1a' : c.toLowerCase().includes('white') ? '#f5f5f5' : c.toLowerCase().includes('silver') ? '#c0c0c0' : c.toLowerCase().includes('gray') ? '#808080' : c.toLowerCase().includes('blue') ? '#3b82f6' : c.toLowerCase().includes('red') ? '#ef4444' : c.toLowerCase().includes('green') ? '#22c55e' : '#5a62ff' }}
                          aria-label={`Select ${c}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-dark-400 mb-2">Size</label>
                    <div className="flex gap-2 flex-wrap">
                      {product.sizes.slice(0, 6).map((s) => (
                        <button
                          key={s}
                          className="px-3 py-1.5 rounded-lg border border-dark-700 hover:border-primary-500 text-sm transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
<button
                      onClick={() => { handleAddToCart({} as React.MouseEvent<HTMLElement>); setQuickView(false) }}
                      className="flex-1 btn-primary"
                    >
                    Add to Cart
                  </button>
                  <button
                    onClick={handleWishlist}
                    className="px-6 py-3 btn-secondary"
                  >
                    {inWishlist ? 'Remove' : 'Save'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}