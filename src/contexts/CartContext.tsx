import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Product } from '../data/products'

interface CartItem {
  product: Product
  quantity: number
  selectedColor: string
  selectedSize: string
}

interface CartContextType {
  items: CartItem[]
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  addItem: (product: Product, color?: string, size?: string) => void
  removeItem: (productId: string, color: string, size: string) => void
  updateQuantity: (productId: string, color: string, size: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getSubtotal: () => number
  getTotal: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const initialItems = (): CartItem[] => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('cart')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return []
      }
    }
  }
  return []
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items))
  }, [items])

  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)
  const toggleCart = () => setIsOpen(prev => !prev)

  const addItem = (product: Product, color = product.colors[0], size = product.sizes[0]) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id &&
                item.selectedColor === color &&
                item.selectedSize === size
      )

      if (existingIndex >= 0) {
        const newItems = [...prev]
        newItems[existingIndex].quantity += 1
        return newItems
      }

      return [...prev, { product, quantity: 1, selectedColor: color, selectedSize: size }]
    })
    openCart()
  }

  const removeItem = (productId: string, color: string, size: string) => {
    setItems(prev => prev.filter(
      item => !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size)
    ))
  }

  const updateQuantity = (productId: string, color: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, color, size)
      return
    }
    setItems(prev => prev.map(item =>
      item.product.id === productId && item.selectedColor === color && item.selectedSize === size
        ? { ...item, quantity }
        : item
    ))
  }

  const clearCart = () => setItems([])

  const getTotalItems = () => items.reduce((sum, item) => sum + item.quantity, 0)

  const getSubtotal = () => items.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 0
  )

  const getTotal = () => {
    const subtotal = getSubtotal()
    const shipping = subtotal > 200 ? 0 : 15
    return subtotal + shipping
  }

  return (
    <CartContext.Provider value={{
      items,
      isOpen,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalItems,
      getSubtotal,
      getTotal,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}