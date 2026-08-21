'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Hero } from '../../components/Hero/Hero'
import { CategoryCard } from '../../components/CategoryCard/CategoryCard'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { Deals } from '../../components/Deals/Deals'
import { Testimonials } from '../../components/Testimonials/Testimonials'
import { Newsletter } from '../../components/Newsletter/Newsletter'
import { Footer } from '../../components/Footer/Footer'
import { Navbar } from '../../components/Navbar/Navbar'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { categories, getFeaturedProducts, getNewProducts } from '../../data/products'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'
import { useTheme } from '../../contexts/ThemeContext'

export function Home() {
  const { isOpen: cartOpen, closeCart } = useCart()
  const { isOpen: searchOpen, closeSearch } = useSearch()
  const { theme } = useTheme()
  const featuredProducts = getFeaturedProducts()
  const newProducts = getNewProducts()

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-16 lg:pt-20">
        <Hero />
        
        <section className="py-24 lg:py-32 relative" aria-labelledby="categories-heading">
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
                Browse by Category
              </span>
              <h2 id="categories-heading" className="heading-lg text-white mb-4">
                Shop by <span className="text-gradient">Category</span>
              </h2>
              <p className="text-lg text-dark-400">
                Explore our curated collections across every category.
              </p>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8">
              {categories.map((category, index) => (
                <CategoryCard key={category.id} category={category} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32 relative" aria-labelledby="featured-heading">
          <div className="absolute inset-0 bg-gradient-radial from-accent-500/5 via-transparent to-transparent" />
          
          <div className="section-container relative">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-sm font-medium mb-4">
                  Featured Products
                </span>
                <h2 id="featured-heading" className="heading-lg text-white">
                  Our <span className="text-gradient">Favorites</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-right lg:text-left"
              >
                <a href="/shop" className="btn-secondary inline-flex items-center gap-2">
                  View All Products
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
              </motion.div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.slice(0, 8).map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Deals />

        <section className="py-24 lg:py-32 relative" aria-labelledby="new-heading">
          <div className="section-container relative">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-4">
                  Just Landed
                </span>
                <h2 id="new-heading" className="heading-lg text-white">
                  New <span className="text-gradient">Arrivals</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <a href="/shop?sort=newest" className="btn-secondary inline-flex items-center gap-2">
                  View All New
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
              </motion.div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {newProducts.slice(0, 8).map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      <CartSlideOut isOpen={cartOpen} onClose={closeCart} />
      <Search 
        isOpen={searchOpen} 
        onClose={closeSearch} 
        onSearch={(query) => window.location.href = `/shop?q=${encodeURIComponent(query)}`} 
      />
    </div>
  )
}