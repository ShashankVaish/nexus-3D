'use client'

import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BoxGeometry, MeshStandardMaterial, Mesh, ConeGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, OctahedronGeometry, IcosahedronGeometry, TorusKnotGeometry } from 'three'

interface CategoryModelProps {
  type: string
}

const geometries: Record<string, any> = {
  electronics: BoxGeometry,
  fashion: ConeGeometry,
  shoes: CylinderGeometry,
  watches: TorusGeometry,
  accessories: OctahedronGeometry,
  gaming: IcosahedronGeometry,
  home: SphereGeometry,
  beauty: TorusKnotGeometry,
}

const geometryProps: Record<string, any> = {
  electronics: [0.8, 0.8, 0.8],
  fashion: [0.6, 1.2, 4],
  shoes: [0.5, 1, 0.5, 8],
  watches: [0.6, 0.15, 16, 32],
  accessories: [0.7],
  gaming: [0.6],
  home: [0.7, 32, 32],
  beauty: [0.4, 0.15, 64, 16, 2, 3],
}

const colors: Record<string, string> = {
  electronics: '#5a62ff',
  fashion: '#ec4899',
  shoes: '#f97316',
  watches: '#eab308',
  accessories: '#a855f7',
  gaming: '#22c55e',
  home: '#14b8a6',
  beauty: '#f43f5e',
}

export function CategoryModel({ type }: CategoryModelProps) {
  const meshRef = useRef<Mesh>(null!)
  const Geometry = geometries[type] || BoxGeometry
  const props = geometryProps[type] || [1, 1, 1]
  const geometry = useMemo(() => new Geometry(...props), [Geometry, props])
  const color = colors[type] || '#5a62ff'

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3
      meshRef.current.rotation.y += delta * 0.5
      meshRef.current.rotation.z += delta * 0.2
    }
  })

  return (
    <mesh
      ref={meshRef}
      castShadow
      receiveShadow
      position={[0, 0, 0]}
    >
      <primitive object={geometry} />
      <meshStandardMaterial
        color={color}
        metalness={0.2}
        roughness={0.3}
        transparent
        opacity={0.9}
        emissive={color}
        emissiveIntensity={0.15}
      />
    </mesh>
  )
}

export function ProductPreviewModel({ 
  type = 'electronics',
  color = '#5a62ff',
  scale = 1,
  rotation = [0, 0, 0],
  onLoad
}: {
  type?: string
  color?: string
  scale?: number
  rotation?: [number, number, number]
  onLoad?: () => void
}) {
  const meshRef = useRef<Mesh>(null!)
  const Geometry = geometries[type] || BoxGeometry
  const props = geometryProps[type] || [1, 1, 1]
  const geometry = useMemo(() => new Geometry(...props), [Geometry, props])

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2
    }
  })

  return (
    <group
      scale={scale}
      rotation={rotation}
    >
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
      >
        <primitive object={geometry} />
        <meshStandardMaterial
          color={color}
          metalness={0.3}
          roughness={0.4}
          envMapIntensity={1.5}
        />
      </mesh>
    </group>
  )
}