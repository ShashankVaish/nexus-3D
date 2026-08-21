import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import App from './App'
import { ThemeProvider } from './contexts/ThemeContext'
import { CartProvider } from './contexts/CartContext'
import { WishlistProvider } from './contexts/WishlistContext'
import { SearchProvider } from './contexts/SearchContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig transition={{ type: 'spring', stiffness: 100, damping: 30 }}>
      <BrowserRouter>
        <ThemeProvider>
          <CartProvider>
            <WishlistProvider>
              <SearchProvider>
                <App />
              </SearchProvider>
            </WishlistProvider>
          </CartProvider>
        </ThemeProvider>
      </BrowserRouter>
    </MotionConfig>
  </React.StrictMode>
)