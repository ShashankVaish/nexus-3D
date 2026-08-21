'use client'

import { Search } from './Search'
import { useSearch } from '../../contexts/SearchContext'
import { useNavigate } from 'react-router-dom'

export function SearchWrapper() {
  const { isOpen, closeSearch } = useSearch()
  const navigate = useNavigate()

  const handleSearch = (query: string) => {
    navigate(`/shop?q=${encodeURIComponent(query)}`)
    closeSearch()
  }

  return <Search isOpen={isOpen} onClose={closeSearch} onSearch={handleSearch} />
}