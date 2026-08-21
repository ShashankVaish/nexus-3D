'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { products, Product } from '../../data/products'
import { ProductCard } from '../ProductCard/ProductCard'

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
  .slice(0, 8)

export function Deals() {
  const [timeLeft, setTimeLeft] = useState<Record<string, { days: number; hours: number; minutes: number; seconds: number }>>({})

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

  return (
    <section className="py-24 lg:py-32 relative" aria-labelledby="deals-heading">
      <div className="absolute inset-0 bg-gradient-radial from-accent-500/5 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-500/10 via-transparent to-transparent" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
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
          <h2 id="deals-heading" className="heading-lg text-white mb-4">
            Today's <span className="text-gradient">Best Deals</span>
          </h2>
          <p className="text-lg text-dark-400">
            Save big on premium products. These offers won't last forever — grab them while you can.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dealProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative group"
            >
              <ProductCard product={product} index={index} />
              
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-accent-500/20 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <a href="/deals" className="btn-secondary inline-flex items-center gap-2">
            View All Deals
            <motion.svg
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function CountdownTimer({ productId, timeLeft }: { productId: string; timeLeft: { days: number; hours: number; minutes: number; seconds: number } }) {
  const { days, hours, minutes, seconds } = timeLeft
  const isUrgent = days === 0 && hours < 24

  if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
    return (
      <span className="text-xs font-medium text-red-400">Ended</span>
    )
  }

  return (
    <div className={`flex items-center gap-1.5 ${isUrgent ? 'animate-pulse' : ''}`}>
      {days > 0 && (
        <>
          <span className="font-mono font-semibold text-white">{days}</span>
          <span className="text-dark-500 text-xs">d</span>
        </>
      )}
      <span className="font-mono font-semibold text-white">{hours.toString().padStart(2, '0')}</span>
      <span className="text-dark-500 text-xs">:</span>
      <span className="font-mono font-semibold text-white">{minutes.toString().padStart(2, '0')}</span>
      <span className="text-dark-500 text-xs">:</span>
      <span className="font-mono font-semibold text-white">{seconds.toString().padStart(2, '0')}</span>
      <span className="text-dark-500 text-xs">left</span>
    </div>
  )
}

function DealBadge({ discount }: { discount: number }) {
  return (
    <div className="absolute top-4 left-4 z-10">
      <motion.div
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg shadow-red-500/25"
      >
        -{discount}%
      </motion.div>
    </div>
  )
}