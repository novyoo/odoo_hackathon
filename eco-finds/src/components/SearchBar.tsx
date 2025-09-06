"use client"

import { useState } from "react"

interface SearchBarProps {
  onSearch?: (query: string) => void
  placeholder?: string
  className?: string
}

export function SearchBar({ onSearch, placeholder = "Search eco-friendly products...", className = "" }: SearchBarProps) {
  const [query, setQuery] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch?.(query)
  }

  return (
    <form onSubmit={handleSubmit} className={`max-w-2xl mx-auto ${className}`}>
      <div className="flex">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base text-primary-dark placeholder-primary-medium border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary-medium focus:border-transparent"
        />
        <button
          type="submit"
          className="px-4 sm:px-6 py-2 sm:py-3 bg-primary-dark text-white font-medium rounded-r-md hover:bg-primary-medium focus:outline-none focus:ring-2 focus:ring-primary-medium focus:ring-offset-2 text-sm sm:text-base"
        >
          Search
        </button>
      </div>
    </form>
  )
}
