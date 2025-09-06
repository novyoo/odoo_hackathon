"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { SearchBar } from "@/components/SearchBar"
import { ProductCard } from "@/components/ProductCard"
import { useCart } from "@/contexts/CartContext"
import { useAuth } from "@/contexts/AuthContext"

// Demo products for the home page
const featuredProducts = [
  {
    id: "1",
    title: "Eco-Friendly Water Bottle",
    description: "Bamboo-clad stainless steel water bottle, perfect for daily hydration.",
    price: 29.99,
    originalPrice: 39.99,
    category: "DRINKWARE",
    seller: { name: "EcoBottle Co" },
    rating: 5,
    badge: "Carbon Neutral",
    badgeColor: "bg-primary-dark",
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=200&fit=crop"
  },
  {
    id: "2",
    title: "Organic Cotton Tote Bag",
    description: "100% organic cotton tote bag, sustainably made and durable.",
    price: 24.99,
    category: "BAGS",
    seller: { name: "GreenWear" },
    rating: 4,
    badge: "100% Organic",
    badgeColor: "bg-primary-cream",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop"
  },
  {
    id: "3",
    title: "Bamboo Utensil Set",
    description: "Complete bamboo utensil set with spoon, fork, knife, and chopsticks.",
    price: 19.99,
    originalPrice: 24.99,
    category: "KITCHEN",
    seller: { name: "BambooLife" },
    rating: 5,
    badge: "Plastic-Free",
    badgeColor: "bg-primary-dark",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop"
  },
  {
    id: "4",
    title: "Natural Soap Bundle",
    description: "Set of 3 natural soaps made with organic ingredients and essential oils.",
    price: 34.99,
    category: "BEAUTY",
    seller: { name: "NaturalBeauty" },
    rating: 4,
    badge: "Vegan",
    badgeColor: "bg-primary-dark",
    imageUrl: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=200&fit=crop"
  }
]

const categories = [
  {
    name: "Organic",
    icon: "🌿",
    count: "120+ items",
    color: "bg-primary-light",
    category: "Clothing"
  },
  {
    name: "Recycled",
    icon: "♻️",
    count: "85+ items",
    color: "bg-primary-light",
    category: "Other"
  },
  {
    name: "Certified",
    icon: "🏆",
    count: "200+ items",
    color: "bg-primary-light",
    category: "Electronics"
  }
]

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const { getTotalItems } = useCart()
  const { user } = useAuth()
  const cartItemCount = getTotalItems()

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    // Navigate to products page with search query
    router.push(`/products?search=${encodeURIComponent(query)}`)
  }

  const handleCategoryClick = (category: string) => {
    // Navigate to products page with category filter
    router.push(`/products?category=${encodeURIComponent(category)}`)
  }

  const handleStartShopping = () => {
    router.push("/products")
  }

  const handleLearnMore = () => {
    // Scroll to impact section or navigate to about page
    const impactSection = document.getElementById("impact-section")
    if (impactSection) {
      impactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center py-6 gap-4">
            <div className="flex items-center">
              <Link href="/" className="text-2xl sm:text-3xl font-bold text-primary-dark">
                EcoFinds
              </Link>
              <span className="ml-2 text-xs sm:text-sm text-primary-medium hidden sm:inline">Sustainable Marketplace</span>
            </div>
            <nav className="flex flex-wrap justify-center sm:justify-end items-center space-x-2 sm:space-x-4">
              <Link href="/products" className="text-primary-dark hover:text-primary-medium text-sm sm:text-base">
                Browse Products
              </Link>
              <Link href="/cart" className="text-primary-dark hover:text-primary-medium flex items-center text-sm sm:text-base relative">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                </svg>
                Cart
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary-dark text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>
              {user ? (
                <Link href="/dashboard" className="text-primary-dark hover:text-primary-medium text-sm sm:text-base">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link href="/login" className="text-primary-dark hover:text-primary-medium text-sm sm:text-base">
                    Login
                  </Link>
                  <Link href="/signup" className="bg-primary-dark text-white px-3 sm:px-4 py-2 rounded-md hover:bg-primary-medium text-sm sm:text-base">
                    Sign Up
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-dark to-primary-medium text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative">
            {/* 100% Sustainable Badge */}
            <div className="inline-block bg-primary-cream text-primary-dark px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="mr-1">🌿</span>
              100% Sustainable
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Shop Eco-Friendly Products for a Better Tomorrow
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-primary-light">
            Discover sustainable alternatives that protect our planet while meeting your everyday needs.
          </p>
          <div className="max-w-2xl mx-auto mb-8">
            <SearchBar onSearch={handleSearch} placeholder="Search for sustainable products..." />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleStartShopping}
              className="bg-primary-cream text-primary-dark px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-light transition-colors flex items-center justify-center"
            >
              START SHOPPING →
            </button>
            <button 
              onClick={handleLearnMore}
              className="bg-primary-medium text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-light hover:text-primary-dark transition-colors"
            >
              LEARN MORE
            </button>
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-dark mb-12 text-center">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div 
                key={index} 
                onClick={() => handleCategoryClick(category.category)}
                className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${category.color} flex items-center justify-center text-2xl`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-primary-dark mb-2">{category.name}</h3>
                <p className="text-primary-medium">{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-primary-dark">
              Featured Products
            </h2>
            <div className="bg-primary-cream text-primary-dark px-4 py-2 rounded-full text-sm font-medium">
              Trending Now
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact Together Section */}
      <section id="impact-section" className="py-16 bg-gradient-to-r from-primary-dark to-primary-medium text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Impact Together</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">2.5K</div>
              <div className="text-primary-light">CO₂ Saved (tons)</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15K</div>
              <div className="text-primary-light">Plastic Bottles Avoided</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-light">Eco Brands</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-dark text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 EcoFinds. Making sustainability accessible.</p>
        </div>
      </footer>
    </div>
  )
}
