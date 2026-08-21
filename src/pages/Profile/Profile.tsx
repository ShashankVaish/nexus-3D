'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/Navbar/Navbar'
import { Footer } from '../../components/Footer/Footer'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'
import { useTheme } from '../../contexts/ThemeContext'

export function Profile() {
  const navigate = useNavigate()
  const { isOpen: cartOpen, closeCart } = useCart()
  const { items: wishlistItems, isInWishlist } = useWishlist()
  const { theme, toggleTheme } = useTheme()
  const { isOpen: searchOpen, closeSearch } = useSearch()

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'settings'>('orders')

  const mockOrders = [
    { id: 'ORD-2024-001', date: '2024-01-15', status: 'Delivered', total: 499, items: 2 },
    { id: 'ORD-2024-002', date: '2024-01-10', status: 'Shipped', total: 1299, items: 1 },
    { id: 'ORD-2024-003', date: '2024-01-05', status: 'Processing', total: 349, items: 1 },
  ]

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-16 lg:pt-20">
        <div className="section-container py-8 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <h1 className="heading-lg text-white">My Account</h1>
            <p className="text-dark-400 mt-2">Manage your orders, wishlist, and settings</p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            <motion.aside
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="glass-strong rounded-2xl p-6 border border-dark-700/50 sticky top-24">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-dark-800">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-display font-bold text-2xl">
                    JD
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">John Doe</h3>
                    <p className="text-sm text-dark-500">john@example.com</p>
                  </div>
                </div>

                <nav className="space-y-1" aria-label="Account navigation">
                  {[
                    { id: 'orders', label: 'My Orders', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg> },
                    { id: 'wishlist', label: 'Wishlist', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
                    { id: 'settings', label: 'Settings', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                          : 'text-dark-400 hover:text-white hover:bg-dark-800/50'
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-dark-800">
                  <button
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-dark-400 hover:text-white hover:bg-dark-800/50 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {theme === 'dark' ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        )}
                      </svg>
                      <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
                    </span>
                    <span className="text-sm text-dark-500">Beta</span>
                  </button>
                </div>

                <Link
                  to="/"
                  className="w-full mt-4 btn-secondary text-center"
                >
                  Back to Shop
                </Link>
              </div>
            </motion.aside>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3 space-y-6"
            >
              {activeTab === 'orders' && (
                <div>
                  <h2 className="font-display text-xl font-semibold text-white mb-6">Order History</h2>
                  <div className="space-y-4">
                    {mockOrders.map((order) => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-strong rounded-2xl p-6 border border-dark-700/50"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                          <div>
                            <p className="font-medium text-white">{order.id}</p>
                            <p className="text-sm text-dark-500">Placed on {new Date(order.date).toLocaleDateString()}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                              order.status === 'Shipped' ? 'bg-blue-500/20 text-blue-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {order.status}
                            </span>
                            <span className="font-semibold text-white">${order.total}</span>
                            <Link to={`/orders/${order.id}`} className="btn-secondary text-sm">View Details</Link>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-dark-500">
                          <span>{order.items} item{order.items !== 1 ? 's' : ''}</span>
                          <span>•</span>
                          <span>Total: ${order.total}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-xl font-semibold text-white">Wishlist</h2>
                    {wishlistItems.length > 0 && (
                      <button className="text-sm text-red-400 hover:text-red-300">Clear Wishlist</button>
                    )}
                  </div>
                  {wishlistItems.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-16 glass-strong rounded-2xl border border-dark-700/50"
                    >
                      <svg className="w-16 h-16 mx-auto mb-4 text-dark-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                      <h3 className="font-display text-xl font-semibold text-white mb-2">Your wishlist is empty</h3>
                      <p className="text-dark-400 mb-6">Save items you love for later</p>
                      <Link to="/shop" className="btn-primary">Start Shopping</Link>
                    </motion.div>
                  ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {wishlistItems.map((product, index) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="relative glass-strong rounded-2xl p-4 border border-dark-700/50 group"
                        >
                          <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-dark-800">
                            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                          </div>
                          <h4 className="font-medium text-white mb-1 truncate">{product.name}</h4>
                          <p className="text-sm text-dark-500 mb-2">{product.category}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-white">${product.price}</span>
                            <div className="flex gap-2">
                              <button className="btn-secondary text-sm px-3 py-1.5">Add to Cart</button>
                              <button className="p-2 rounded-lg text-red-400 hover:bg-red-500/10" aria-label="Remove from wishlist">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h2 className="font-display text-xl font-semibold text-white mb-6">Settings</h2>
                  <div className="space-y-6">
                    <div className="glass-strong rounded-2xl p-6 border border-dark-700/50">
                      <h3 className="font-medium text-white mb-4">Profile Information</h3>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm font-medium text-dark-400 mb-2">First Name</label>
                          <input type="text" defaultValue="John" className="input-field" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-dark-400 mb-2">Last Name</label>
                          <input type="text" defaultValue="Doe" className="input-field" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-dark-400 mb-2">Email</label>
                          <input type="email" defaultValue="john@example.com" className="input-field" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-dark-400 mb-2">Phone</label>
                          <input type="tel" defaultValue="+1 (555) 000-0000" className="input-field" />
                        </div>
                      </div>
                      <button className="mt-4 btn-primary">Save Changes</button>
                    </div>

                    <div className="glass-strong rounded-2xl p-6 border border-dark-700/50">
                      <h3 className="font-medium text-white mb-4">Notifications</h3>
                      <div className="space-y-4">
                        {[
                          'Order updates',
                          'Shipping notifications',
                          'Promotional offers',
                          'New product launches',
                          'Price drop alerts',
                        ].map((notification, i) => (
                          <label key={i} className="flex items-center justify-between cursor-pointer">
                            <span className="text-dark-300">{notification}</span>
                            <input
                              type="checkbox"
                              defaultChecked={i < 3}
                              className="w-5 h-5 accent-primary-500 border-dark-600 rounded focus:ring-primary-500"
                            />
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="glass-strong rounded-2xl p-6 border border-dark-700/50 border-red-500/30">
                      <h3 className="font-medium text-white mb-4">Danger Zone</h3>
                      <button className="btn-secondary border-red-500/30 text-red-400 hover:bg-red-500/10">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
      <CartSlideOut isOpen={cartOpen} onClose={closeCart} />
      <Search isOpen={searchOpen} onClose={closeSearch} onSearch={() => {}} />
    </div>
  )
}