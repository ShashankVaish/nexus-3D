'use client'

import React, { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Html, OrbitControls, CameraShake, PerspectiveCamera } from '@react-three/drei'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MotionConfig, motion } from 'framer-motion'
import { Color, Vector3, MeshStandardMaterial, Group, TextureLoader, sRGBEncoding, ACESFilmicToneMapping } from 'three'

const MODEL_URLS: Record<string, string> = {
  'Wireless Headphones Pro': 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/headphones.glb',
  'Smart Watch Ultra': 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/watch.glb',
  'Gaming Console X': 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/console.glb',
  'Premium Running Sneakers': 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/shoe.glb',
  'Mechanical Keyboard Pro': 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/keyboard.glb',
  'Smartphone Pro Max': 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/phone.glb',
  'Designer Leather Backpack': 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/backpack.glb',
  'Smart Glasses AR': 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/models/gltf/glasses.glb',
}

interface ProductViewer3DProps {
  productName: string
  selectedColor: string
  onColorChange?: (color: string) => void
  className?: string
  autoRotate?: boolean
}

const colorPresets: Record<string, { color: string; metalness: number; roughness: number }> = {
  'Midnight Black': { color: '#0a0a0a', metalness: 0.3, roughness: 0.4 },
  'Silver': { color: '#c0c0c0', metalness: 0.8, roughness: 0.2 },
  'Space Gray': { color: '#5a5a5a', metalness: 0.5, roughness: 0.3 },
  'Natural Titanium': { color: '#a0a0a0', metalness: 0.7, roughness: 0.25 },
  'Black Titanium': { color: '#1a1a1a', metalness: 0.6, roughness: 0.3 },
  'Obsidian': { color: '#0d0d0d', metalness: 0.2, roughness: 0.5 },
  'White': { color: '#f5f5f5', metalness: 0.1, roughness: 0.6 },
  'Carbon': { color: '#151515', metalness: 0.4, roughness: 0.4 },
  'Volt/Black': { color: '#ccff00', metalness: 0.1, roughness: 0.7 },
  'White/Blue': { color: '#ffffff', metalness: 0.1, roughness: 0.6 },
  'Red/Black': { color: '#cc0000', metalness: 0.1, roughness: 0.7 },
  'Green/White': { color: '#00cc44', metalness: 0.1, roughness: 0.7 },
  'Anodized Black': { color: '#0a0a0a', metalness: 0.4, roughness: 0.3 },
  'E-White': { color: '#fafafa', metalness: 0.1, roughness: 0.6 },
  'Navy': { color: '#001f3f', metalness: 0.2, roughness: 0.5 },
  'Blue Titanium': { color: '#3b82f6', metalness: 0.6, roughness: 0.25 },
  'White Titanium': { color: '#f0f0f0', metalness: 0.7, roughness: 0.2 },
  'Midnight': { color: '#0f0f1a', metalness: 0.1, roughness: 0.8 },
  'Cognac': { color: '#8b4513', metalness: 0.1, roughness: 0.9 },
  'Forest': { color: '#1b4332', metalness: 0.1, roughness: 0.8 },
  'Charcoal': { color: '#36454f', metalness: 0.1, roughness: 0.7 },
  'Matte Black': { color: '#1a1a1a', metalness: 0.1, roughness: 0.9 },
  'Arctic White': { color: '#ffffff', metalness: 0.1, roughness: 0.6 },
  'Titanium': { color: '#878787', metalness: 0.8, roughness: 0.2 },
}

function Model({ productName, selectedColor, autoRotate = true }: { productName: string; selectedColor: string; autoRotate?: boolean }) {
  const groupRef = useRef<Group>(null!)
  const [loaded, setLoaded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const mouseRef = useRef({ x: 0, y: 0 })
  const { camera } = useThree()

  const modelUrl = MODEL_URLS[productName] || MODEL_URLS['Wireless Headphones Pro']
  const gltf = useLoader(GLTFLoader, modelUrl)

  const colorConfig = colorPresets[selectedColor] || colorPresets['Midnight Black']

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate && !hovered) {
      groupRef.current.rotation.y += delta * 0.15
    }
    
    if (groupRef.current) {
      const targetX = mouseRef.current.x * 0.2
      const targetY = -mouseRef.current.y * 0.2
      
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.03
      groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.03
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
        const mats = Array.isArray(child.material) ? child.material : [child.material]
        mats.forEach((mat: any) => {
          const meshMat = mat as MeshStandardMaterial
          meshMat.color.set(colorConfig.color)
          meshMat.metalness = colorConfig.metalness
          meshMat.roughness = colorConfig.roughness
          meshMat.envMapIntensity = 1.5
          meshMat.needsUpdate = true
        })
      }
    }
  })

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onPointerMove={(e) => {
        const canvas = e.target as HTMLCanvasElement
        const rect = canvas.getBoundingClientRect()
        mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        mouseRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      }}
      // @ts-ignore
      onLoad={() => setLoaded(true)}
      dispose={null}
    >
      <primitive object={model} />
    </group>
  )
}

function Fallback() {
  return (
    <Html wrapperClass="w-full h-full flex items-center justify-center">
      <div className="text-center text-dark-500">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p>Loading 3D model...</p>
      </div>
    </Html>
  )
}

function CameraControls({ 
  onReset, 
  onZoomIn, 
  onZoomOut,
  color,
  onColorChange 
}: { 
  onReset: () => void
  onZoomIn: () => void
  onZoomOut: () => void
  color: string
  onColorChange: (color: string) => void
}) {
  const { camera } = useThree()
  const [distance, setDistance] = useState(3.5)

  const handleZoomIn = () => {
    const newDist = Math.max(2, distance - 0.5)
    setDistance(newDist)
    onZoomIn()
  }

  const handleZoomOut = () => {
    const newDist = Math.min(6, distance + 0.5)
    setDistance(newDist)
    onZoomOut()
  }

  const handleReset = () => {
    setDistance(3.5)
    onReset()
  }

  return (
    <Html
      position={[0, -2.2, 0]}
      className="pointer-events-auto"
      wrapperClass="flex flex-col items-center gap-2"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 px-4 py-2 glass-strong rounded-xl shadow-lg"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleZoomOut}
          className="p-2 rounded-lg glass hover:bg-dark-800/50 text-dark-400 hover:text-white transition-colors"
          aria-label="Zoom out"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleReset}
          className="px-4 py-2 rounded-lg glass hover:bg-dark-800/50 text-dark-400 hover:text-white text-sm font-medium transition-colors"
          aria-label="Reset view"
        >
          Reset
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleZoomIn}
          className="p-2 rounded-lg glass hover:bg-dark-800/50 text-dark-400 hover:text-white transition-colors"
          aria-label="Zoom in"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-2 px-3 py-2 glass-strong rounded-xl shadow-lg"
      >
        {Object.entries(colorPresets).slice(0, 6).map(([name, config]) => (
          <motion.button
            key={name}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onColorChange(name)}
            className={`w-8 h-8 rounded-xl border-2 transition-all ${
              config.color === colorPresets[color]?.color 
                ? 'border-white scale-110 shadow-lg' 
                : 'border-dark-700 hover:border-primary-500'
            }`}
            style={{ backgroundColor: config.color }}
            aria-label={`Select ${name}`}
            aria-pressed={config.color === colorPresets[color]?.color}
          />
        ))}
      </motion.div>
    </Html>
  )
}

export function ProductViewer3D({ 
  productName, 
  selectedColor, 
  onColorChange,
  className = '',
  autoRotate = true 
}: ProductViewer3DProps) {
  const [cameraPosition, setCameraPosition] = useState([0, 1, 3.5])
  const zoomRef = useRef(3.5)

  const handleReset = () => {
    setCameraPosition([0, 1, 3.5])
    zoomRef.current = 3.5
  }

  const handleZoomIn = () => {
    zoomRef.current = Math.max(2, zoomRef.current - 0.5)
    setCameraPosition([0, 1, zoomRef.current] as [number, number, number])
  }

  const handleZoomOut = () => {
    zoomRef.current = Math.min(6, zoomRef.current + 0.5)
    setCameraPosition([0, 1, zoomRef.current] as [number, number, number])
  }

  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: cameraPosition as [number, number, number], fov: 40 }}
        gl={{ 
          antialias: true, 
          alpha: true, 
          preserveDrawingBuffer: true,
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        shadows
        style={{ outline: 'none' }}
      >
        <color attach="background" args={['#0f172a']} />
        
        <ambientLight intensity={0.6} />
        <directionalLight 
          position={[5, 10, 7]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize-width={2048} 
          shadow-mapSize-height={2048}
          shadow-camera-far={20}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
        <directionalLight position={[-5, 5, -5]} intensity={0.3} />
        <pointLight position={[0, 3, 3]} color="#5a62ff" intensity={2} distance={15} decay={2} />
        <pointLight position={[3, 0, -2]} color="#a855f7" intensity={1} distance={15} decay={2} />

        <Suspense fallback={<Fallback />}>
          <Model productName={productName} selectedColor={selectedColor} autoRotate={autoRotate} />
        </Suspense>

        <OrbitControls
          onChange={(e: any) => {
            const pos = e.target.position.toArray()
            setCameraPosition(pos as [number, number, number])
          }}
        />

        <CameraControls
          onReset={handleReset}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          color={selectedColor}
          onColorChange={onColorChange || (() => {})}
        />
      </Canvas>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute bottom-4 left-4 right-4 flex justify-center gap-2 pointer-events-none"
      >
        <div className="flex items-center gap-2 px-4 py-2 glass-strong rounded-xl text-sm text-dark-400">
          <kbd className="px-2 py-1 bg-dark-800 rounded text-white font-mono text-xs">Click</kbd>
          <span>Drag to rotate</span>
          <kbd className="px-2 py-1 bg-dark-800 rounded text-white font-mono text-xs">Scroll</kbd>
          <span>Zoom</span>
        </div>
      </motion.div>
    </div>
  )
}