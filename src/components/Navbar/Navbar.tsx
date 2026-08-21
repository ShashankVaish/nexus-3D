'use client'

import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../../contexts/ThemeContext'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/shop?category=electronics', label: 'Categories' },
  { href: '/deals', label: 'Deals' },
  { href: '/about', label: 'About' },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { items: cartItems, toggleCart, getTotalItems } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { isOpen: searchOpen, openSearch, closeSearch } = useSearch()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const totalCartItems = getTotalItems()

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-dark-950/80 backdrop-blur-xl border-b border-dark-800/50' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl lg:text-2xl" aria-label="Nexus 3D Home">
              <span className="text-gradient">Nexus</span><span className="text-white">3D</span>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    location.pathname === item.href || location.pathname.startsWith(item.href + '?')
                      ? 'text-primary-400'
                      : 'text-dark-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {location.pathname === item.href || location.pathname.startsWith(item.href + '?') && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-dark-400 hover:text-white"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                )}
              </button>

              <button
                onClick={openSearch}
                className="p-2 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-dark-400 hover:text-white"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>

              <button
                onClick={toggleCart}
                className="relative p-2 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-dark-400 hover:text-white"
                aria-label={`Shopping cart, ${totalCartItems} items`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                {totalCartItems > 0 && (
                  <motion.span
                    className="absolute -top-1 -right-1 w-5 h-5 text-xs flex items-center justify-center bg-primary-500 text-white rounded-full font-medium"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 0.3 }}
                  >
                    {totalCartItems > 99 ? '99+' : totalCartItems}
                  </motion.span>
                )}
              </button>

              <button
                className="relative p-2 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-dark-400 hover:text-white"
                aria-label={`Wishlist, ${wishlistItems.length} items`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 text-xs flex items-center justify-center bg-accent-500 text-white rounded-full font-medium">
                    {wishlistItems.length > 99 ? '99+' : wishlistItems.length}
                  </span>
                )}
              </button>

              <div className="relative group">
                <button className="flex items-center gap-2 p-2 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500" />
                  <svg className="w-4 h-4 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 glass-strong rounded-xl py-2 shadow-lg border border-dark-700/50"
                  >
                    <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-dark-800/50">Profile</Link>
                    <Link to="/orders" className="block px-4 py-2 text-sm hover:bg-dark-800/50">Orders</Link>
                    <Link to="/settings" className="block px-4 py-2 text-sm hover:bg-dark-800/50">Settings</Link>
                    <hr className="my-2 border-dark-700" />
                    <button className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-dark-800/50">Sign Out</button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <button
              className="lg:hidden p-2 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-colors text-dark-400 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed top-20 left-0 right-0 bottom-0 bg-dark-950/98 backdrop-blur-xl z-40 flex flex-col p-6"
          >
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                    location.pathname === item.href ? 'bg-primary-500/20 text-primary-400' : 'text-dark-400 hover:text-white hover:bg-dark-800/50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-4 pt-4 border-t border-dark-800">
                <button onClick={toggleTheme} className="flex-1 px-4 py-3 rounded-xl bg-dark-800/50 text-left font-medium">
                  {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dark-950/95 backdrop-blur-xl flex items-start justify-center pt-20 px-4"
            onClick={(e) => { if (e.target === e.currentTarget) closeSearch() }}
          >
            <motion.div
              initial={{ scale: 0.9, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: -20 }}
              className="w-full max-w-2xl glass-strong rounded-2xl p-6 shadow-2xl"
            >
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <input
                  type="text"
                  placeholder="Search products, categories, brands..."
                  className="w-full pl-12 pr-4 py-4 bg-dark-900/50 border border-dark-700 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Escape' && closeSearch()}
                />
                <button
                  onClick={() => closeSearch()}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-dark-400 hover:text-white"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-dark-500 mb-3">Trending</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Headphones', 'Smart Watch', 'Sneakers', 'Keyboard', 'Gaming'].map((trend) => (
                      <button key={trend} className="px-3 py-1.5 rounded-full bg-dark-800/50 hover:bg-dark-800 text-sm text-dark-400 hover:text-white transition-colors">
                        {trend}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-dark-500 mb-3">Recent Searches</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Wireless Headphones', 'Mechanical Keyboard', 'Running Shoes'].map((recent) => (
                      <button key={recent} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-800/50 hover:bg-dark-800 text-sm text-dark-400 hover:text-white transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {recent}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}