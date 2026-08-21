'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/Navbar/Navbar'
import { Footer } from '../../components/Footer/Footer'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'

export function Checkout() {
  const navigate = useNavigate()
  const { items, getSubtotal, getTotal, clearCart, closeCart } = useCart()
  const { isOpen: searchOpen, closeSearch } = useSearch()

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
    phone: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
    saveInfo: false,
  })

  const subtotal = getSubtotal()
  const total = getTotal()
  const shipping = subtotal > 200 ? 0 : 15

  if (items.length === 0) {
    navigate('/cart')
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    } else {
      await new Promise(resolve => setTimeout(resolve, 2000))
      clearCart()
      navigate('/checkout/success')
    }
  }

  const steps = [
    { number: 1, label: 'Information', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
    { number: 2, label: 'Shipping', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg> },
    { number: 3, label: 'Payment', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg> },
  ]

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
            <h1 className="heading-lg text-white">Checkout</h1>
            <p className="text-dark-400 mt-2">Complete your purchase securely</p>
          </motion.div>

          <div className="flex items-center justify-center gap-4 mb-12">
            {steps.map((s, i) => (
              <motion.div
                key={s.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold ${step > s.number ? 'bg-primary-500 text-white' : step === s.number ? 'bg-primary-500/20 text-primary-400 border border-primary-500' : 'bg-dark-800 text-dark-500'}`}>
                  {step > s.number ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  ) : s.icon}
                </div>
                <span className={`hidden sm:block text-sm font-medium ${step >= s.number ? 'text-white' : 'text-dark-500'}`}>{s.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence mode="wait">
                <motion.form
                  key={step}
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {step === 1 && (
                    <>
                      <h2 className="font-display text-xl font-semibold text-white mb-6">Contact Information</h2>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-dark-400 mb-2">Email</label>
                          <input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                            className="input-field"
                            required
                            autoComplete="email"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-dark-400 mb-2">Phone</label>
                          <input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                            className="input-field"
                            autoComplete="tel"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-dark-400 mb-2">First Name</label>
                        <input
                          id="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                          className="input-field"
                          required
                          autoComplete="given-name"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-dark-400 mb-2">Last Name</label>
                        <input
                          id="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                          className="input-field"
                          required
                          autoComplete="family-name"
                        />
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h2 className="font-display text-xl font-semibold text-white mb-6">Shipping Address</h2>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="address" className="block text-sm font-medium text-dark-400 mb-2">Address</label>
                          <input
                            id="address"
                            type="text"
                            value={formData.address}
                            onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                            className="input-field"
                            required
                            autoComplete="street-address"
                          />
                        </div>
                        <div>
                          <label htmlFor="city" className="block text-sm font-medium text-dark-400 mb-2">City</label>
                          <input
                            id="city"
                            type="text"
                            value={formData.city}
                            onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                            className="input-field"
                            required
                            autoComplete="address-level2"
                          />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label htmlFor="state" className="block text-sm font-medium text-dark-400 mb-2">State/Province</label>
                          <input
                            id="state"
                            type="text"
                            value={formData.state}
                            onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                            className="input-field"
                            required
                            autoComplete="address-level1"
                          />
                        </div>
                        <div>
                          <label htmlFor="zip" className="block text-sm font-medium text-dark-400 mb-2">ZIP/Postal Code</label>
                          <input
                            id="zip"
                            type="text"
                            value={formData.zip}
                            onChange={(e) => setFormData(prev => ({ ...prev, zip: e.target.value }))}
                            className="input-field"
                            required
                            autoComplete="postal-code"
                          />
                        </div>
                        <div>
                          <label htmlFor="country" className="block text-sm font-medium text-dark-400 mb-2">Country</label>
                          <select
                            id="country"
                            value={formData.country}
                            onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                            className="input-field"
                          >
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="UK">United Kingdom</option>
                            <option value="AU">Australia</option>
                            <option value="DE">Germany</option>
                            <option value="FR">France</option>
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <h2 className="font-display text-xl font-semibold text-white mb-6">Payment</h2>
                      <div>
                        <label htmlFor="cardName" className="block text-sm font-medium text-dark-400 mb-2">Name on Card</label>
                        <input
                          id="cardName"
                          type="text"
                          value={formData.cardName}
                          onChange={(e) => setFormData(prev => ({ ...prev, cardName: e.target.value }))}
                          className="input-field"
                          required
                          autoComplete="cc-name"
                        />
                      </div>
                      <div>
                        <label htmlFor="cardNumber" className="block text-sm font-medium text-dark-400 mb-2">Card Number</label>
                        <input
                          id="cardNumber"
                          type="text"
                          value={formData.cardNumber}
                          onChange={(e) => setFormData(prev => ({ ...prev, cardNumber: e.target.value }))}
                          className="input-field font-mono"
                          required
                          autoComplete="cc-number"
                          placeholder="4242 4242 4242 4242"
                          maxLength={19}
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label htmlFor="cardExpiry" className="block text-sm font-medium text-dark-400 mb-2">Expiry</label>
                          <input
                            id="cardExpiry"
                            type="text"
                            value={formData.cardExpiry}
                            onChange={(e) => setFormData(prev => ({ ...prev, cardExpiry: e.target.value }))}
                            className="input-field"
                            required
                            autoComplete="cc-exp"
                            placeholder="MM/YY"
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <label htmlFor="cardCvv" className="block text-sm font-medium text-dark-400 mb-2">CVV</label>
                          <input
                            id="cardCvv"
                            type="text"
                            value={formData.cardCvv}
                            onChange={(e) => setFormData(prev => ({ ...prev, cardCvv: e.target.value }))}
                            className="input-field"
                            required
                            autoComplete="cc-csc"
                            placeholder="123"
                            maxLength={4}
                          />
                        </div>
                      </div>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.saveInfo}
                          onChange={(e) => setFormData(prev => ({ ...prev, saveInfo: e.target.checked }))}
                          className="w-4 h-4 accent-primary-500 border-dark-600 rounded focus:ring-primary-500"
                        />
                        <span className="text-dark-300">Save this information for next time</span>
                      </label>
                    </>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-dark-800">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="btn-secondary"
                      >
                        Back
                      </button>
                    )}
                    <button
                      type="submit"
                      className="btn-primary px-8 py-3"
                    >
                      {step === 3 ? 'Place Order' : 'Continue'}
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                    </button>
                  </div>
                </motion.form>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="sticky top-24 glass-strong rounded-2xl p-6 border border-dark-700/50"
              >
                <h2 className="font-display text-xl font-bold text-white mb-6">Order Summary</h2>
                
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-3">
                      <div className="relative w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden bg-dark-800">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{item.product.name}</p>
                        <p className="text-xs text-dark-500">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold text-white">${(item.product.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-dark-800 pt-4">
                  <div className="flex justify-between text-dark-400">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-dark-400">
                    <span>Shipping</span>
                    <span className="text-white">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold text-white border-t border-dark-800 pt-3">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-primary-500/10 border border-primary-500/20 rounded-xl">
                  <p className="text-sm text-primary-400">
                    <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    Your payment is secured with 256-bit SSL encryption
                  </p>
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