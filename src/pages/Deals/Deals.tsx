'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { products } from '../../data/products'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { Navbar } from '../../components/Navbar/Navbar'
import { Footer } from '../../components/Footer/Footer'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'

import { Product } from '../../data/products'

interface DealProduct extends Product {
  discount: number
  originalPrice: number
  endTime: Date
}

const dealProducts: DealProduct[] = products
  .filter(p => p.discount && p.discount > 0)
  .map(p => ({
    ...p,
    discount: p.discount!,
    originalPrice: p.originalPrice!,
    endTime: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000),
  }))

export function Deals() {
  const { isOpen: cartOpen, closeCart } = useCart()
  const { isOpen: searchOpen, closeSearch } = useSearch()
  const [timeLeft, setTimeLeft] = useState<Record<string, { days: number; hours: number; minutes: number; seconds: number }>>({})
  const [filter, setFilter] = useState<'all' | 'ending-soon' | 'biggest-discount' | 'newest'>('all')

  useEffect(() => {
    const updateTimers = () => {
      const newTimeLeft: Record<string, { days: number; hours: number; minutes: number; seconds: number }> = {}
      
      dealProducts.forEach(product => {
        const diff = product.endTime.getTime() - Date.now()
        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24))
          const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
          const seconds = Math.floor((diff % (1000 * 60)) / 1000)
          newTimeLeft[product.id] = { days, hours, minutes, seconds }
        } else {
          newTimeLeft[product.id] = { days: 0, hours: 0, minutes: 0, seconds: 0 }
        }
      })
      
      setTimeLeft(newTimeLeft)
    }

    updateTimers()
    const interval = setInterval(updateTimers, 1000)
    return () => clearInterval(interval)
  }, [])

  const filteredDeals = [...dealProducts].sort((a, b) => {
    switch (filter) {
      case 'ending-soon':
        return a.endTime.getTime() - b.endTime.getTime()
      case 'biggest-discount':
        return b.discount - a.discount
      case 'newest':
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-16 lg:pt-20">
        <section className="py-16 lg:py-24 relative" aria-labelledby="deals-heading">
          <div className="absolute inset-0 bg-gradient-radial from-accent-500/5 via-transparent to-transparent" />
          <div className="section-container relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <motion.div
                    animate={{ scale: [1, 0.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-500"
                  />
                </span>
                Limited Time Offers
              </span>
              <h1 id="deals-heading" className="heading-xl text-white mb-4">
                Today's <span className="text-gradient">Best Deals</span>
              </h1>
              <p className="text-lg text-dark-400">
                Save up to 20% on premium products. These offers won't last forever.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap items-center justify-center gap-2 mb-12"
            >
              {([
                { value: 'all', label: 'All Deals' },
                { value: 'ending-soon', label: 'Ending Soon' },
                { value: 'biggest-discount', label: 'Biggest Discount' },
                { value: 'newest', label: 'Newest' },
              ] as const).map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    filter === f.value
                      ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                      : 'text-dark-400 hover:text-white hover:bg-dark-800/50 border border-dark-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDeals.map((product, index) => (
                <DealCard 
                  key={product.id} 
                  product={product} 
                  timeLeft={timeLeft[product.id] || { days: 0, hours: 0, minutes: 0, seconds: 0 }}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 border-y border-dark-800" aria-labelledby="flash-heading">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <h2 id="flash-heading" className="heading-lg text-white mb-4">
                Flash <span className="text-gradient">Sales</span>
              </h2>
              <p className="text-lg text-dark-400">
                Extra discounts for the next 24 hours only.
              </p>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDeals.slice(0, 6).map((product, index) => (
                <FlashDealCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <CartSlideOut isOpen={cartOpen} onClose={closeCart} />
      <Search isOpen={searchOpen} onClose={closeSearch} onSearch={() => {}} />
    </div>
  )
}

function DealCard({ product, timeLeft, index }: { product: DealProduct; timeLeft: { days: number; hours: number; minutes: number; seconds: number }; index: number }) {
  const { days, hours, minutes, seconds } = timeLeft
  const isUrgent = days === 0 && hours < 24

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="relative group"
    >
      <div className="aspect-square rounded-2xl overflow-hidden bg-dark-800 relative">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <motion.div
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg shadow-red-500/25"
          >
            -{product.discount}%
          </motion.div>
          {product.isNew && (
            <span className="px-3 py-1.5 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-xs font-medium rounded-full">
              New
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-4 bg-gradient-to-t from-dark-950/90 to-transparent">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span className={`font-mono font-semibold ${isUrgent ? 'text-red-400 animate-pulse' : 'text-white'}`}>
              {days > 0 ? `${days}d ` : ''}{hours.toString().padStart(2, '0')}:{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary-500/10 text-primary-400">
          {product.category}
        </span>
        <h3 className="font-display text-lg font-semibold text-white mt-2 line-clamp-1 group-hover:text-primary-400 transition-colors">
          {product.name}
        </h3>
        <div className="mt-3 flex items-center gap-3">
          <span className="font-display text-xl font-bold text-white">${product.price}</span>
          <span className="text-sm text-dark-500 line-through">${product.originalPrice}</span>
        </div>
      </div>
    </motion.article>
  )
}

function FlashDealCard({ product, index }: { product: DealProduct; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass-strong rounded-2xl p-4 border border-dark-700/50 relative overflow-hidden"
    >
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-red-500/20 to-transparent rounded-full blur-xl" />
      
      <div className="flex gap-4">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-dark-800">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-red-500/10 text-red-400">Flash Sale</span>
          <h4 className="font-medium text-white mt-1 truncate">{product.name}</h4>
          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold text-white">${product.price}</span>
            <span className="text-sm text-dark-500 line-through">${product.originalPrice}</span>
            <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs font-medium rounded">{product.discount}% OFF</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}