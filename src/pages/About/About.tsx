'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '../../components/Navbar/Navbar'
import { Footer } from '../../components/Footer/Footer'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'

export function About() {
  const { isOpen: cartOpen, closeCart } = useCart()
  const { isOpen: searchOpen, closeSearch } = useSearch()

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-16 lg:pt-20">
        <section className="py-24 lg:py-32 relative" aria-labelledby="about-heading">
          <div className="absolute inset-0 bg-gradient-radial from-primary-500/10 via-transparent to-transparent" />
          <div className="section-container relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
                About Nexus 3D
              </span>
              <h1 id="about-heading" className="heading-xl text-white mb-6">
                Redefining <span className="text-gradient">E-Commerce</span>
              </h1>
              <p className="text-lg text-dark-400 leading-relaxed">
                We believe shopping should be an experience, not a transaction. 
                Our platform combines cutting-edge 3D visualization with seamless commerce 
                to bring products to life before they arrive at your door.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 lg:py-32" aria-labelledby="mission-heading">
          <div className="section-container">
            <div className="grid lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
                  title: 'Immersive 3D',
                  desc: 'Rotate, zoom, and inspect every product in stunning detail with our WebGL-powered viewer.'
                },
                {
                  icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
                  title: 'Lightning Fast',
                  desc: 'Optimized performance with edge caching and progressive loading for instant interactions.'
                },
                {
                  icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                  title: 'Secure & Private',
                  desc: 'End-to-end encryption, SOC2 compliance, and zero data selling — your privacy is paramount.'
                },
              ].map((feature, index) => (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="glass-strong rounded-2xl p-8 border border-dark-700/50 hover:border-primary-500/30 transition-colors"
                >
                  <div className="w-16 h-16 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-dark-400 leading-relaxed">{feature.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32 border-y border-dark-800" aria-labelledby="stats-heading">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            >
              {[
                { value: '50K+', label: 'Happy Customers' },
                { value: '10K+', label: 'Products' },
                { value: '98%', label: 'Satisfaction Rate' },
                { value: '24/7', label: 'Support Available' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="font-display text-5xl lg:text-6xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-dark-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-24 lg:py-32" aria-labelledby="team-heading">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <h2 id="team-heading" className="heading-lg text-white mb-4">
                Meet the <span className="text-gradient">Team</span>
              </h2>
              <p className="text-lg text-dark-400">
                A passionate group of engineers, designers, and dreamers building the future of retail.
              </p>
            </motion.div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: 'Alex Chen', role: 'CEO & Founder', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face' },
                { name: 'Sarah Kim', role: 'CTO', avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop&crop=face' },
                { name: 'Marcus Webb', role: 'Head of Design', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face' },
                { name: 'Priya Patel', role: 'VP Engineering', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face' },
              ].map((member, index) => (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group"
                >
                  <div className="aspect-square rounded-2xl overflow-hidden mb-4 bg-dark-800">
                    <img 
                      src={member.avatar} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h4 className="font-semibold text-white">{member.name}</h4>
                  <p className="text-sm text-primary-400">{member.role}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32 border-y border-dark-800" aria-labelledby="values-heading">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 id="values-heading" className="heading-lg text-white mb-4">
                Our <span className="text-gradient">Values</span>
              </h2>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                { title: 'Customer First', desc: 'Every decision starts with the customer experience.' },
                { title: 'Innovation', desc: 'Pushing boundaries with 3D, AR, and AI technology.' },
                { title: 'Quality', desc: 'Curated selection of premium products only.' },
                { title: 'Transparency', desc: 'Honest pricing, real reviews, no hidden fees.' },
              ].map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="glass-strong rounded-2xl p-6 border border-dark-700/50"
                >
                  <h3 className="font-display text-lg font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-dark-400">{value.desc}</p>
                </motion.div>
              ))}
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