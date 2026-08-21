'use client'

import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Testimonial {
  id: number
  name: string
  role: string
  avatar: string
  rating: number
  review: string
  product: string
  productImage: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Tech Reviewer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'The 3D product viewer completely changed how I shop online. Being able to rotate and zoom into every detail of the headphones before buying gave me total confidence in my purchase.',
    product: 'Wireless Headphones Pro',
    productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop',
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    role: 'Software Engineer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'Best mechanical keyboard I\'ve ever owned. The gasket mount feels incredible, and the 3D viewer let me see the switch orientation and keycap profile perfectly. Shipping was lightning fast too.',
    product: 'Mechanical Keyboard Pro',
    productImage: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=80&h=80&fit=crop',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Marathon Runner',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'These carbon-plated shoes are a game changer for my tempo runs. The 3D view showed me exactly how the plate sits in the midsole. Hit a new 5K PR last week!',
    product: 'Premium Running Sneakers',
    productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop',
  },
  {
    id: 4,
    name: 'David Park',
    role: 'Gaming Content Creator',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'The ultrawide monitor is insane for both gaming and productivity. The 3D model let me visualize the curve radius perfectly. 240Hz at 5120x1440 is buttery smooth.',
    product: 'Ultrawide Gaming Monitor',
    productImage: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=80&h=80&fit=crop',
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    role: 'Fashion Blogger',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    rating: 4,
    review: 'The leather backpack quality exceeded expectations. Full-grain leather ages beautifully. The 3D viewer showed the stitching detail and interior organization perfectly.',
    product: 'Designer Leather Backpack',
    productImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=80&h=80&fit=crop',
  },
  {
    id: 6,
    name: 'Alex Kumar',
    role: 'AR Developer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'Smart glasses with actual usable AR? The Micro-OLED displays are crisp. Being able to inspect the frame design and lens tech in 3D before the $599 purchase was crucial.',
    product: 'Smart Glasses AR',
    productImage: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=80&h=80&fit=crop',
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)

  const next = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index)
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return
    const touchEnd = e.changedTouches[0].clientX
    const diff = touchStart - touchEnd
    if (Math.abs(diff) > 50) {
      if (diff > 0) next()
      else prev()
    }
    setTouchStart(null)
  }

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + 3)
  const remaining = testimonials.length - (currentIndex + 3)

  return (
    <section className="py-24 lg:py-32 relative" aria-labelledby="testimonials-heading">
      <div className="absolute inset-0 bg-gradient-radial from-primary-500/5 via-transparent to-transparent" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
            Trusted by 50,000+ Customers
          </span>
          <h2 id="testimonials-heading" className="heading-lg text-white mb-4">
            What Our <span className="text-gradient">Customers Say</span>
          </h2>
          <p className="text-lg text-dark-400">
            Real experiences from real customers who discovered the future of shopping.
          </p>
        </motion.div>

        <div 
          className="relative"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <TestimonialCard 
                  key={testimonial.id} 
                  testimonial={testimonial}
                  index={index}
                />
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              disabled={currentIndex === 0}
              className="p-3 rounded-xl glass border border-dark-700 hover:border-primary-500/30 text-dark-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </motion.button>

            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {Array.from({ length: Math.ceil(testimonials.length / 3) }, (_, i) => i).map((i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => goToSlide(i * 3)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    Math.floor(currentIndex / 3) === i
                      ? 'bg-primary-500 w-8'
                      : 'bg-dark-700 hover:bg-dark-600'
                  }`}
                  role="tab"
                  aria-selected={Math.floor(currentIndex / 3) === i}
                  aria-label={`Go to testimonial group ${i + 1}`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              disabled={currentIndex + 3 >= testimonials.length}
              className="p-3 rounded-xl glass border border-dark-700 hover:border-primary-500/30 text-dark-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="flex items-center justify-center gap-8 flex-wrap text-dark-500">
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              <span>4.8/5 Average Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              <span>50,000+ Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>98% Would Recommend</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="flex-1 min-w-0 basis-1/3 lg:basis-1/3"
    >
      <article className="glass-strong rounded-2xl p-6 h-full border border-dark-700/50 flex flex-col">
        <div className="flex items-start gap-4 mb-4">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-dark-700"
          />
          <div>
            <h4 className="font-semibold text-white">{testimonial.name}</h4>
            <p className="text-sm text-dark-500">{testimonial.role}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 mb-4" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-5 h-5 ${i < testimonial.rating ? 'fill-amber-400 text-amber-400' : 'text-dark-700'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        <p className="text-dark-300 leading-relaxed mb-6 flex-1">
          &ldquo;{testimonial.review}&rdquo;
        </p>

        <div className="flex items-center gap-3 p-3 bg-dark-900/50 rounded-xl border border-dark-700">
          <img
            src={testimonial.productImage}
            alt={testimonial.product}
            className="w-12 h-12 rounded-lg object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-dark-500">Purchased</p>
            <p className="font-medium text-white truncate">{testimonial.product}</p>
          </div>
          <svg className="w-5 h-5 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </div>
      </article>
    </motion.div>
  )
}