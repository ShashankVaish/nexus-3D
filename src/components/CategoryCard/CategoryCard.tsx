'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Category } from '../../data/products'
import { Canvas } from '@react-three/fiber'
import { CategoryModel } from './CategoryModel'

interface CategoryCardProps {
  category: Category
  index?: number
}

const categoryColors: Record<string, string> = {
  electronics: 'from-primary-500 to-primary-600',
  fashion: 'from-pink-500 to-rose-500',
  shoes: 'from-orange-500 to-amber-500',
  watches: 'from-yellow-500 to-amber-600',
  accessories: 'from-purple-500 to-violet-500',
  gaming: 'from-green-500 to-emerald-500',
  home: 'from-teal-500 to-cyan-500',
  beauty: 'from-rose-500 to-pink-500',
}

const categoryIcons: Record<string, React.ReactNode> = {
  electronics: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  ),
  fashion: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  ),
  shoes: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
    </svg>
  ),
  watches: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  accessories: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  gaming: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010.986 10H7a1 1 0 00-1 1v4a1 1 0 01-1 1H3a1 1 0 01-1-1V7a1 1 0 011-1h4a1 1 0 011 1v.364l3.5-2.5a1 1 0 011.45.385l3.197 2.132a1 1 0 00.55.083V13a1 1 0 001 1h1.5a1 1 0 00.966-.732l3-4.5A1 1 0 0021 7.88V7a1 1 0 00-1-1h-4a1 1 0 01-1-1V3a1 1 0 00-1-1H7a1 1 0 01-1 1v10a1 1 0 001 1h4a1 1 0 00.986-.832l3.197-2.132a1 1 0 000-1.502z" />
    </svg>
  ),
  home: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10" />
    </svg>
  ),
  beauty: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const gradient = categoryColors[category.id] || 'from-primary-500 to-accent-500'
  const Icon = categoryIcons[category.id] || categoryIcons.electronics

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        boxShadow: '0 30px 60px rgba(90, 98, 255, 0.2)'
      }}
      className="category-card group cursor-pointer"
    >
      <Link to={`/shop?category=${category.id}`} className="block h-full">
        <div className="relative h-48 lg:h-56 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-dark-900/50 to-dark-950" />
          
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <Canvas
              className="w-full h-full"
              camera={{ position: [0, 0, 3], fov: 40 }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={1} />
              <directionalLight position={[2, 4, 3]} intensity={1.5} />
              <pointLight position={[-2, 2, 2]} color="#5a62ff" intensity={2} distance={10} decay={2} />
              <CategoryModel type={category.id} />
            </Canvas>
          </div>

          <div className="absolute inset-0 flex items-end justify-between p-6">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
              {Icon}
            </div>
            <div className="text-right">
              <p className="text-3xl font-display font-bold text-white">{category.count}+</p>
              <p className="text-dark-400 text-sm">Products</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-display text-xl font-semibold text-white group-hover:text-primary-400 transition-colors">
            {category.name}
          </h3>
          <p className="mt-1 text-sm text-dark-500">{category.count} products available</p>
        </div>
      </Link>

      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
      />
    </motion.article>
  )
}