'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../../contexts/CartContext'
import { Product } from '../../data/products'
import { Link } from 'react-router-dom'

interface CartSlideOutProps {
  isOpen: boolean
  onClose: () => void
}

export function CartSlideOut({ isOpen, onClose }: CartSlideOutProps) {
  const { items, removeItem, updateQuantity, getSubtotal, getTotal, clearCart, closeCart } = useCart()

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  const subtotal = getSubtotal()
  const total = getTotal()
  const shipping = subtotal > 200 ? 0 : 15

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-full max-w-md lg:max-w-xl z-50 bg-dark-950 border-l border-dark-800 flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between p-6 border-b border-dark-800">
          <h2 className="font-display text-2xl font-bold text-white">Shopping Cart</h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 rounded-xl glass hover:bg-dark-800/50 text-dark-400 hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </motion.button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center h-full text-center py-12"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 rounded-2xl bg-dark-900/50 flex items-center justify-center mb-6"
              >
                <svg className="w-10 h-10 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </motion.div>
              <h3 className="font-display text-xl font-semibold text-white mb-2">Your cart is empty</h3>
              <p className="text-dark-500 mb-6 max-w-xs">Looks like you haven't added any products yet.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { onClose(); window.location.href = '/shop' }}
                className="btn-primary"
              >
                Continue Shopping
              </motion.button>
            </motion.div>
          ) : (
            <motion.ul className="space-y-4" role="list">
              {items.map((item, index) => (
                <CartItem 
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                  item={item}
                  index={index}
                  onRemove={removeItem}
                  onUpdateQuantity={updateQuantity}
                />
              ))}
            </motion.ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-dark-800 p-6 space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between text-dark-400">
                <span>Subtotal</span>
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

            <div className="flex flex-col gap-3 pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { closeCart(); window.location.href = '/checkout' }}
                className="btn-primary text-center py-4"
              >
                Proceed to Checkout
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="btn-secondary text-center py-3"
              >
                Continue Shopping
              </motion.button>
            </div>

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
        )}
      </motion.aside>
    </AnimatePresence>
  )
}

interface CartItemProps {
  item: {
    product: Product
    quantity: number
    selectedColor: string
    selectedSize: string
  }
  index: number
  onRemove: (productId: string, color: string, size: string) => void
  onUpdateQuantity: (productId: string, color: string, size: string, quantity: number) => void
}

function CartItem({ item, index, onRemove, onUpdateQuantity }: CartItemProps) {
  const { product, quantity, selectedColor, selectedSize } = item
  const lineTotal = product.price * quantity

  return (
    <motion.li
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      layout
      className="flex gap-4 p-4 bg-dark-900/50 rounded-2xl border border-dark-800"
    >
      <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-dark-800">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-white truncate">{product.name}</h4>
        <div className="flex items-center gap-3 mt-1 text-sm text-dark-500">
          <span>Color: {selectedColor}</span>
          <span>Size: {selectedSize}</span>
        </div>
        <p className="font-semibold text-white mt-2">${lineTotal.toFixed(2)}</p>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 bg-dark-800 rounded-xl px-3 py-1">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onUpdateQuantity(product.id, selectedColor, selectedSize, quantity - 1)}
            disabled={quantity <= 1}
            className="p-1 text-dark-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Decrease quantity"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
          </motion.button>
          <span className="w-8 text-center font-medium text-white">{quantity}</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onUpdateQuantity(product.id, selectedColor, selectedSize, quantity + 1)}
            className="p-1 text-dark-400 hover:text-white"
            aria-label="Increase quantity"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          </motion.button>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onRemove(product.id, selectedColor, selectedSize)}
          className="p-2 rounded-lg text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          aria-label={`Remove ${product.name}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </motion.button>
      </div>
    </motion.li>
  )
}