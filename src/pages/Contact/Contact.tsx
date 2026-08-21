'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from '../../components/Navbar/Navbar'
import { Footer } from '../../components/Footer/Footer'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'

export function Contact() {
  const { isOpen: cartOpen, closeCart } = useCart()
  const { isOpen: searchOpen, closeSearch } = useSearch()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    await new Promise(resolve => setTimeout(resolve, 1500))
    setStatus('success')
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 5000)
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-16 lg:pt-20">
        <section className="py-16 lg:py-24 relative" aria-labelledby="contact-heading">
          <div className="absolute inset-0 bg-gradient-radial from-primary-500/5 via-transparent to-transparent" />
          <div className="section-container relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
                Get in Touch
              </span>
              <h1 id="contact-heading" className="heading-xl text-white mb-4">
                We'd Love to <span className="text-gradient">Hear From You</span>
              </h1>
              <p className="text-lg text-dark-400">
                Have questions? Need help with an order? Our team is here to assist you 24/7.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-1 space-y-8"
              >
                <div className="glass-strong rounded-2xl p-6 border border-dark-700/50">
                  <h3 className="font-display text-lg font-semibold text-white mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    {[
                      { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, label: 'Email', value: 'support@nexus3d.com', href: 'mailto:support@nexus3d.com' },
                      { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>, label: 'Phone', value: '+1 (800) 555-0123', href: 'tel:+18005550123' },
                      { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>, label: 'Address', value: '123 Innovation Drive, San Francisco, CA 94105', href: 'https://maps.google.com' },
                    ].map((contact) => (
                      <a key={contact.label} href={contact.href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 rounded-xl bg-dark-900/50 hover:bg-dark-800/50 transition-colors">
                        <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 flex-shrink-0">
                          {contact.icon}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-dark-400">{contact.label}</p>
                          <p className="text-white hover:text-primary-400 transition-colors">{contact.value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="glass-strong rounded-2xl p-6 border border-dark-700/50">
                  <h3 className="font-display text-lg font-semibold text-white mb-4">Business Hours</h3>
                  <div className="space-y-3">
                    {[
                      'Monday - Friday: 9am - 9pm EST',
                      'Saturday: 10am - 6pm EST',
                      'Sunday: 11am - 4pm EST',
                      'Holidays: Closed',
                    ].map((hour, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-dark-800 last:border-0">
                        <span className="text-dark-300">{hour.split(':')[0]}</span>
                        <span className="text-white font-medium">{hour.split(': ')[1]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="lg:col-span-2"
              >
                <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 border border-dark-700/50 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-dark-400 mb-2">Full Name</label>
                      <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="input-field"
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-dark-400 mb-2">Email Address</label>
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
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-dark-400 mb-2">Subject</label>
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                      className="input-field"
                      required
                    >
                      <option value="">Select a topic</option>
                      <option value="order">Order Inquiry</option>
                      <option value="shipping">Shipping & Delivery</option>
                      <option value="returns">Returns & Refunds</option>
                      <option value="technical">Technical Support</option>
                      <option value="billing">Billing & Payments</option>
                      <option value="partnership">Partnership Opportunities</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-dark-400 mb-2">Message</label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      className="input-field min-h-[150px] resize-y"
                      required
                      rows={5}
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-primary-500 border-dark-600 rounded focus:ring-primary-500" required />
                      <span className="text-dark-300">I agree to the <a href="/privacy" className="text-primary-400 hover:underline">Privacy Policy</a> and <a href="/terms" className="text-primary-400 hover:underline">Terms of Service</a></span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full sm:w-auto px-8 py-4"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                        Sending...
                      </span>
                    ) : status === 'success' ? (
                      <span className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Message Sent!
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </button>

                  {status === 'success' && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-green-400 text-sm"
                    >
                      Thank you for reaching out! We'll get back to you within 24 hours.
                    </motion.p>
                  )}

                  {status === 'error' && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm"
                    >
                      Something went wrong. Please try again later.
                    </motion.p>
                  )}
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 border-y border-dark-800" aria-labelledby="faq-heading">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <h2 id="faq-heading" className="heading-lg text-white mb-4">
                Frequently Asked <span className="text-gradient">Questions</span>
              </h2>
              <p className="text-lg text-dark-400">
                Quick answers to common questions.
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              <FAQAccordion />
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

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      q: 'How does the 3D product viewer work?',
      a: 'Our 3D viewer uses WebGL and Three.js to render interactive product models directly in your browser. You can rotate, zoom, and change colors/variants in real-time without any plugins.'
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 30-day return policy on all products. Items must be in original condition with tags attached. Free return shipping on orders over $200.'
    },
    {
      q: 'Do you ship internationally?',
      a: 'Yes, we ship to 50+ countries worldwide. Shipping costs and delivery times vary by location. Duties and taxes may apply for international orders.'
    },
    {
      q: 'How can I track my order?',
      a: 'Once your order ships, you\'ll receive an email with tracking information. You can also track orders in your account dashboard.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay, and Shop Pay. All payments are processed securely with 256-bit SSL encryption.'
    },
    {
      q: 'Can I modify or cancel my order?',
      a: 'You can modify or cancel your order within 1 hour of placing it. After that, it enters processing and cannot be changed. Contact support for assistance.'
    },
  ]

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 }}
          className="glass-strong rounded-xl border border-dark-700/50 overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between text-left"
            aria-expanded={openIndex === index}
          >
            <span className="font-medium text-white pr-4">{faq.q}</span>
            <motion.svg
              animate={{ rotate: openIndex === index ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="w-5 h-5 text-dark-400 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="px-6 pb-6 text-dark-400 border-t border-dark-800"
              >
                {faq.a}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  )
}