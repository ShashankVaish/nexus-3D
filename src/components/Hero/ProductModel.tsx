'use client'

import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useFrame, useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshStandardMaterial, Group, Vector3 } from 'three'
import { Html } from '@react-three/drei'

const MODEL_URL = 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/headphones.glb'

interface ProductModelProps {
  scale?: number
  className?: string
  autoRotate?: boolean
  onLoad?: () => void
}

export function ProductModel({ 
  scale = 1, 
  className = '', 
  autoRotate = true,
  onLoad 
}: ProductModelProps) {
  const groupRef = useRef<Group>(null!)
  const [loaded, setLoaded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const mouseRef = useRef({ x: 0, y: 0 })

  const gltf = useLoader(GLTFLoader, MODEL_URL)

  useFrame((state, delta) => {
    if (groupRef.current && autoRotate && !hovered) {
      groupRef.current.rotation.y += delta * 0.15
    }
    
    if (groupRef.current) {
      const targetX = mouseRef.current.x * 0.3
      const targetY = -mouseRef.current.y * 0.3
      
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.02
      groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.02
    }
  })

  if (!gltf) return null

  const model = gltf.scene.clone(true)
  
  model.traverse((child) => {
    // @ts-ignore
    if (child.isMesh) {
      child.castShadow = true
      child.receiveShadow = true
      // @ts-ignore
      if (child.material) {
        // @ts-ignore
        const mat = child.material as MeshStandardMaterial
        mat.metalness = 0.3
        mat.roughness = 0.4
        mat.envMapIntensity = 1.5
      }
    }
  })

  return (
    <group
      ref={groupRef}
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onPointerMove={(e) => {
        const rect = (e.target as HTMLCanvasElement).getBoundingClientRect()
        mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        mouseRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      }}
      // @ts-ignore
      onLoad={() => {
        setLoaded(true)
        onLoad?.()
      }}
      className={className}
    >
      <primitive object={model} dispose={null} />
      
      <Html
        transform
        position={new Vector3(0, 2.5, 0)}
        className="pointer-events-none"
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.5s' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center px-4 py-2 glass-strong rounded-xl text-white text-sm"
        >
          Premium Headphones Pro
        </motion.div>
      </Html>
    </group>
  )
}

interface FloatingCardProps {
  position: [number, number, number]
  children: React.ReactNode
  delay?: number
}

export function FloatingCard({ position, children, delay = 0 }: FloatingCardProps) {
  return (
    <Html
      transform
      position={position}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay, duration: 0.6, ease: 'easeOut' }}
        className="glass-strong px-4 py-3 rounded-xl shadow-xl min-w-[180px] text-white"
      >
        {children}
      </motion.div>
    </Html>
  )
}