'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setStatus('error')
      setMessage('Please enter a valid email address')
      return
    }

    setStatus('loading')
    setMessage('')

    await new Promise(resolve => setTimeout(resolve, 1500))

    setStatus('success')
    setMessage('Thanks for subscribing! You\'ll be the first to know about new drops.')
    setEmail('')
  }

  return (
    <section className="py-24 lg:py-32 relative" aria-labelledby="newsletter-heading">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-accent-500/10" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E')] opacity-5" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div
            animate={{ 
              boxShadow: [
                '0 0 0 0 rgba(90, 98, 255, 0.4)',
                '0 0 0 20px rgba(90, 98, 255, 0)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 mb-6"
          >
            <svg className="w-10 h-10 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </motion.div>

          <h2 id="newsletter-heading" className="heading-lg text-white mb-4">
            Get the latest <span className="text-gradient">drops first</span>
          </h2>
          <p className="text-lg text-dark-400 mb-8">
            Early access to new products, exclusive deals, and insider content. No spam, unsubscribe anytime.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="input-field w-full sm:flex-1 px-6 py-4 text-lg"
                disabled={status === 'loading' || status === 'success'}
                aria-describedby="email-status"
              />
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={status === 'loading' || status === 'success'}
              className="btn-primary px-8 py-4 text-lg whitespace-nowrap"
            >
              {status === 'loading' ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                  Subscribing...
                </span>
              ) : status === 'success' ? (
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Subscribed!
                </span>
              ) : (
                'Subscribe'
              )}
            </motion.button>
          </form>

          <motion.p
            id="email-status"
            initial={{ opacity: 0 }}
            animate={{ opacity: status !== 'idle' ? 1 : 0 }}
            className={`mt-4 text-sm ${status === 'error' ? 'text-red-400' : 'text-dark-500'}`}
            role="status"
            aria-live="polite"
          >
            {message}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-sm text-dark-500"
          >
            By subscribing, you agree to our{' '}
            <a href="/privacy" className="text-primary-400 hover:text-primary-300 underline underline-offset-2">Privacy Policy</a>
            {' '}and{' '}
            <a href="/terms" className="text-primary-400 hover:text-primary-300 underline underline-offset-2">Terms of Service</a>
            .
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}