"use client"

import { useState, useEffect } from "react"

const categories = [
  "All",
  "Electronics",
  "Clothing",
  "Home & Garden",
  "Books",
  "Sports & Outdoors",
  "Toys & Games",
  "Health & Beauty",
  "Automotive",
  "Other"
]

interface CategoryFilterProps {
  onCategoryChange?: (category: string) => void
  selectedCategory?: string
}

export function CategoryFilter({ onCategoryChange, selectedCategory: externalSelectedCategory }: CategoryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState(externalSelectedCategory || "All")

  useEffect(() => {
    if (externalSelectedCategory !== undefined) {
      setSelectedCategory(externalSelectedCategory)
    }
  }, [externalSelectedCategory])

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    onCategoryChange?.(category)
  }

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => handleCategoryChange(category)}
          className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
            selectedCategory === category
              ? "bg-primary-dark text-white"
              : "bg-white text-primary-dark border border-primary-light hover:bg-primary-light hover:text-primary-dark"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
