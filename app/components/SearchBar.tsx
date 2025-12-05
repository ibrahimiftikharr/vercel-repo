'use client'

import { useState } from 'react'
import Script from 'next/script'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery)
    
    if (searchQuery.length < 2) {
      setResults([])
      return
    }

    setIsSearching(true)
    
    try {
      // Call our Edge Runtime API
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
      const data = await response.json()
      
      if (data.success) {
        setResults(data.results)
        
        // Track search event with our analytics script
        if (typeof window !== 'undefined' && (window as any).recipeAnalytics) {
          (window as any).recipeAnalytics.pageView()
        }
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <>
      <div className="max-w-2xl mx-auto relative">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for recipes..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full px-6 py-4 pl-12 rounded-full border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-800 shadow-lg"
          />
          <svg 
            className="w-6 h-6 text-orange-500 absolute left-4 top-1/2 transform -translate-y-1/2"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {isSearching && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-500"></div>
            </div>
          )}
        </div>

        {/* Search Results Dropdown */}
        {results.length > 0 && (
          <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl border border-gray-100 z-10 overflow-hidden">
            {results.map((result) => (
              <a
                key={result.id}
                href={`/recipe/${result.id}`}
                className="block px-6 py-4 hover:bg-orange-50 transition-colors border-b border-gray-100 last:border-b-0"
              >
                <p className="font-semibold text-gray-900">{result.title}</p>
                <p className="text-sm text-gray-500">Match: {result.match}</p>
              </a>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
