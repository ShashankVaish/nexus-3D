'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById, Product } from '../../data/products'
import { ProductViewer3D } from '../../components/ProductViewer3D/ProductViewer3D'
import { Navbar } from '../../components/Navbar/Navbar'
import { CartSlideOut } from '../../components/Cart/CartSlideOut'
import { Search } from '../../components/Search/Search'
import { Footer } from '../../components/Footer/Footer'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { getProductsByCategory } from '../../data/products'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useSearch } from '../../contexts/SearchContext'

export function ProductDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { isOpen: cartOpen, closeCart } = useCart()
  const { isOpen: searchOpen, closeSearch } = useSearch()
  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()

  const [product, setProduct] = useState<Product | null>(null)
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [showThumbnails, setShowThumbnails] = useState(true)

  useEffect(() => {
    if (id) {
      const found = getProductById(id)
      if (found) {
        setProduct(found)
        setSelectedColor(found.colors[0])
        setSelectedSize(found.sizes[0])
      } else {
        navigate('/shop')
      }
    }
  }, [id, navigate])

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <svg className="animate-spin w-12 h-12 mx-auto mb-4 text-primary-500" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
          <p className="text-dark-400">Loading product...</p>
        </motion.div>
      </div>
    )
  }

  const inWishlist = isInWishlist(product.id)
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0
  const relatedProducts = getProductsByCategory(product.category).filter(p => p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    addItem(product, selectedColor, selectedSize)
  }

  const handleBuyNow = () => {
    addItem(product, selectedColor, selectedSize)
    navigate('/checkout')
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      
      <main className="pt-16 lg:pt-20">
        <div className="section-container py-8 lg:py-12">
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
            aria-label="Breadcrumb"
          >
            <ol className="flex items-center gap-2 text-sm text-dark-500 flex-wrap">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></li>
              <li><a href="/shop" className="hover:text-white transition-colors">Shop</a></li>
              <li><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></li>
              <li><a href={`/shop?category=${product.category.toLowerCase()}`} className="hover:text-white transition-colors">{product.category}</a></li>
              <li><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></li>
              <li className="text-white truncate max-w-xs" aria-current="page">{product.name}</li>
            </ol>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          >
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-dark-900/50 border border-dark-800">
                <ProductViewer3D 
                  productName={product.name} 
                  selectedColor={selectedColor}
                  onColorChange={setSelectedColor}
                  className="w-full h-full"
                />
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide" role="group" aria-label="Product images">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImage === index 
                          ? 'border-primary-500 scale-105' 
                          : 'border-dark-700 hover:border-primary-500/30'
                      }`}
                      aria-label={`View image ${index + 1}`}
                      aria-current={activeImage === index}
                    >
                      <img src={image} alt={`${product.name} view ${index + 1}`} className="w-full h-full object-cover" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <span className="text-sm font-medium px-3 py-1 rounded-full bg-primary-500/10 text-primary-400">
                  {product.category}
                </span>
                <h1 className="heading-lg text-white mt-3">{product.name}</h1>
                
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-white">{product.rating}</span>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5" fill={i < product.rating ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                    <span className="text-dark-500">({product.reviewCount} reviews)</span>
                  </div>
                  {product.inStock && (
                    <span className="flex items-center gap-1 text-green-400 text-sm">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      In Stock
                    </span>
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex items-center gap-4 flex-wrap"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-4xl font-bold text-white">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-dark-500 line-through">${product.originalPrice}</span>
                  )}
                </div>
                {discount > 0 && (
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-orange-500 text-white text-sm font-bold rounded-full"
                  >
                    Save {discount}%
                  </motion.div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-dark-300 leading-relaxed"
              >
                <p>{product.description}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium text-dark-400 mb-3">Color</label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-12 h-12 rounded-xl border-2 transition-all flex items-center justify-center ${
                          selectedColor === color
                            ? 'border-white scale-110 shadow-lg shadow-primary-500/25'
                            : 'border-dark-700 hover:border-primary-500'
                        }`}
                        style={{ backgroundColor: color.toLowerCase().includes('black') ? '#1a1a1a' : color.toLowerCase().includes('white') ? '#f5f5f5' : color.toLowerCase().includes('silver') ? '#c0c0c0' : color.toLowerCase().includes('gray') ? '#808080' : color.toLowerCase().includes('blue') ? '#3b82f6' : color.toLowerCase().includes('red') ? '#ef4444' : color.toLowerCase().includes('green') ? '#22c55e' : color.toLowerCase().includes('purple') ? '#a855f7' : color.toLowerCase().includes('yellow') ? '#eab308' : color.toLowerCase().includes('orange') ? '#f97316' : color.toLowerCase().includes('pink') ? '#ec4899' : '#5a62ff' }}
                        aria-label={`Select ${color}`}
                        aria-pressed={selectedColor === color}
                      >
                        {selectedColor === color && (
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-400 mb-3">Size</label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2.5 rounded-xl border transition-all font-medium text-sm ${
                          selectedSize === size
                            ? 'border-primary-500 bg-primary-500/10 text-primary-400'
                            : 'border-dark-700 text-dark-300 hover:border-primary-500 hover:text-white'
                        }`}
                        aria-pressed={selectedSize === size}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-400 mb-3">Quantity</label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-dark-800 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                        className="px-4 py-2.5 text-dark-400 hover:text-white disabled:opacity-50"
                        aria-label="Decrease quantity"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                      </button>
                      <span className="px-4 font-mono font-semibold text-white min-w-[3ch] text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(99, quantity + 1))}
                        className="px-4 py-2.5 text-dark-400 hover:text-white"
                        aria-label="Increase quantity"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                      </button>
                    </div>
                    <span className="text-sm text-dark-500">Available: {product.inStock ? 'In Stock' : 'Out of Stock'}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-dark-800"
              >
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="btn-primary flex-1 py-4 text-lg"
                >
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="btn-secondary flex-1 py-4 text-lg"
                >
                  Buy Now
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="flex items-center gap-4 pt-4"
              >
                <button
                  onClick={() => toggleItem(product)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-colors ${
                    inWishlist
                      ? 'border-accent-500/30 text-accent-400 bg-accent-500/10'
                      : 'border-dark-700 text-dark-400 hover:border-primary-500/30 hover:text-white'
                  }`}
                  aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  aria-pressed={inWishlist}
                >
                  <svg className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  <span>{inWishlist ? 'Saved' : 'Save'}</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-dark-700 text-dark-400 hover:border-primary-500/30 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                  <span>Share</span>
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="grid grid-cols-3 gap-4 pt-4 border-t border-dark-800"
              >
                <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-dark-900/50">
                  <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                  <span className="font-medium text-white">Free Shipping</span>
                  <span className="text-xs text-dark-500 text-center">On orders $200+</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-dark-900/50">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  <span className="font-medium text-white">Secure Payment</span>
                  <span className="text-xs text-dark-500 text-center">100% Protected</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-dark-900/50">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  <span className="font-medium text-white">Easy Returns</span>
                  <span className="text-xs text-dark-500 text-center">30 Day Policy</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <section className="py-16 lg:py-24 border-y border-dark-800" aria-labelledby="specs-heading">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 id="specs-heading" className="heading-md text-white mb-8">Specifications</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass p-4 rounded-xl border border-dark-700/50"
                  >
                    <dt className="text-sm font-medium text-dark-400 mb-1">{key}</dt>
                    <dd className="text-white">{value}</dd>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="py-16 lg:py-24" aria-labelledby="related-heading">
            <div className="section-container">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-between mb-10"
              >
                <h2 id="related-heading" className="heading-lg text-white">
                  You May Also <span className="text-gradient">Like</span>
                </h2>
                <a href={`/shop?category=${product.category.toLowerCase()}`} className="btn-secondary">
                  View All {product.category}
                </a>
              </motion.div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((relatedProduct, index) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      <CartSlideOut isOpen={cartOpen} onClose={closeCart} />
      <Search 
        isOpen={searchOpen} 
        onClose={closeSearch} 
        onSearch={(query) => { navigate(`/shop?q=${encodeURIComponent(query)}`); closeSearch() }} 
      />
    </div>
  )
}