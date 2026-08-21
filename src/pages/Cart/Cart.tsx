'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/Navbar/Navbar'
import { Footer } from '../../components/Footer/Footer'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'

export function Cart() {
  const navigate = useNavigate()
  const { items, removeItem, updateQuantity, getSubtotal, getTotal, clearCart, closeCart } = useCart()
  const { isOpen: searchOpen, closeSearch } = useSearch()

  const subtotal = getSubtotal()
  const total = getTotal()
  const shipping = subtotal > 200 ? 0 : 15

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-dark-950">
        <Navbar />
        <main className="pt-16 lg:pt-20">
          <div className="section-container py-24 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-md mx-auto"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-24 h-24 rounded-2xl bg-dark-900/50 flex items-center justify-center mx-auto mb-8"
              >
                <svg className="w-12 h-12 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </motion.div>
              <h1 className="heading-lg text-white mb-4">Your Cart is Empty</h1>
              <p className="text-dark-400 mb-8">Looks like you haven't added any products yet.</p>
              <Link to="/shop" className="btn-primary inline-block">
                Continue Shopping
              </Link>
            </motion.div>
          </div>
        </main>
        <Footer />
        <CartSlideOut isOpen={false} onClose={closeCart} />
        <Search isOpen={searchOpen} onClose={closeSearch} onSearch={() => {}} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-16 lg:pt-20">
        <div className="section-container py-8 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="heading-lg text-white">Shopping Cart</h1>
            <p className="text-dark-400 mt-2">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                {items.map((item, index) => (
                  <CartItemRow
                    key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                    item={item}
                    index={index}
                    onRemove={removeItem}
                    onUpdateQuantity={updateQuantity}
                  />
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-8 flex items-center justify-between"
              >
                <Link
                  to="/shop"
                  className="btn-secondary"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                  Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  className="text-sm text-red-400 hover:text-red-300 font-medium"
                >
                  Clear Cart
                </button>
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="sticky top-24 glass-strong rounded-2xl p-6 border border-dark-700/50"
              >
                <h2 className="font-display text-xl font-bold text-white mb-6">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-dark-400">
                    <span>Subtotal ({items.length} items)</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-dark-400">
                    <span>Shipping</span>
                    <span className="text-white">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-primary-400">Add ${(200 - subtotal).toFixed(2)} more for free shipping!</p>
                  )}
                  <div className="flex justify-between text-lg font-semibold text-white border-t border-dark-800 pt-3">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => navigate('/checkout')}
                    className="btn-primary w-full py-4 text-lg"
                  >
                    Proceed to Checkout
                  </button>
                  
                  <div className="flex items-center justify-center gap-4 text-xs text-dark-500 pt-4 border-t border-dark-800">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      Secure Checkout
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                      Encrypted Payment
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <CartSlideOut isOpen={false} onClose={closeCart} />
      <Search isOpen={searchOpen} onClose={closeSearch} onSearch={() => {}} />
    </div>
  )
}

function CartItemRow({ 
  item, 
  index, 
  onRemove, 
  onUpdateQuantity 
}: { 
  item: { product: any; quantity: number; selectedColor: string; selectedSize: string }
  index: number
  onRemove: (productId: string, color: string, size: string) => void
  onUpdateQuantity: (productId: string, color: string, size: string, quantity: number) => void
}) {
  const { product, quantity, selectedColor, selectedSize } = item
  const lineTotal = product.price * quantity

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      layout
      className="flex gap-4 p-4 glass-strong rounded-2xl border border-dark-700/50"
    >
      <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-dark-800">
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-white truncate">{product.name}</h3>
        <div className="flex items-center gap-3 mt-1 text-sm text-dark-500">
          <span>Color: {selectedColor}</span>
          <span>Size: {selectedSize}</span>
        </div>
        <p className="font-semibold text-white mt-2">${lineTotal.toFixed(2)}</p>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 bg-dark-800 rounded-xl px-3 py-1">
          <button
            onClick={() => onUpdateQuantity(product.id, selectedColor, selectedSize, quantity - 1)}
            disabled={quantity <= 1}
            className="p-1 text-dark-400 hover:text-white disabled:opacity-50"
            aria-label="Decrease quantity"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
          </button>
          <span className="w-8 text-center font-medium text-white">{quantity}</span>
          <button
            onClick={() => onUpdateQuantity(product.id, selectedColor, selectedSize, quantity + 1)}
            className="p-1 text-dark-400 hover:text-white"
            aria-label="Increase quantity"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          </button>
        </div>

        <button
          onClick={() => onRemove(product.id, selectedColor, selectedSize)}
          className="p-2 rounded-lg text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          aria-label={`Remove ${product.name}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>
    </motion.div>
  )
}