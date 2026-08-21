'use client'

import React, { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { Product } from '../../data/products'
import { ProductPreviewModel } from '../CategoryCard/CategoryModel'

interface ProductPreviewProps {
  product: Product
  hovered: boolean
  className?: string
}

const categoryToModelType: Record<string, string> = {
  Electronics: 'electronics',
  Fashion: 'fashion',
  Shoes: 'shoes',
  Watches: 'watches',
  Accessories: 'accessories',
  Gaming: 'gaming',
  Home: 'home',
  Beauty: 'beauty',
}

const categoryColors: Record<string, string> = {
  Electronics: '#5a62ff',
  Fashion: '#ec4899',
  Shoes: '#f97316',
  Watches: '#eab308',
  Accessories: '#a855f7',
  Gaming: '#22c55e',
  Home: '#14b8a6',
  Beauty: '#f43f5e',
}

export function ProductPreview({ product, hovered, className }: ProductPreviewProps) {
  const modelType = categoryToModelType[product.category] || 'electronics'
  const color = categoryColors[product.category] || '#5a62ff'
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div className={className} ref={containerRef}>
      <Canvas
        camera={{ position: [0, 0.5, 2.5], fov: 35 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
        shadows
        style={{ outline: 'none' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 4, 3]} intensity={1.2} castShadow />
        <pointLight position={[-2, 2, 2]} color={color} intensity={2} distance={10} decay={2} />
        
        <ProductPreviewModel 
          type={modelType} 
          color={color} 
          scale={1.2}
        />

        <Html
          transform
          position={[0, -1.2, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <motion.div
            animate={{ 
              opacity: hovered ? 1 : 0,
              y: hovered ? 0 : 10,
              scale: hovered ? 1 : 0.95
            }}
            transition={{ duration: 0.3 }}
            className="text-center px-3 py-1.5 glass-strong rounded-lg text-xs text-white whitespace-nowrap"
          >
            {product.name}
          </motion.div>
        </Html>
      </Canvas>
    </div>
  )
}