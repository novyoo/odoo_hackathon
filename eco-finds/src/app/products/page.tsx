"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { SearchBar } from "@/components/SearchBar"
import { CategoryFilter } from "@/components/CategoryFilter"
import { ProductCard } from "@/components/ProductCard"
import { Header } from "@/components/Header"
import { useCart } from "@/contexts/CartContext"

// Demo products for each category - 3-4 products per category with placeholder images
const demoProducts = [
  // Electronics (4 products)
  {
    id: "1",
    title: "Solar Phone Charger",
    description: "Portable solar charger for your devices, eco-friendly power solution.",
    price: 45.00,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "SolarTech"
    }
  },
  {
    id: "2",
    title: "Energy-Efficient LED Bulbs",
    description: "Set of 4 LED bulbs that last 25 years and use 80% less energy.",
    price: 25.00,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "EcoLight"
    }
  },
  {
    id: "3",
    title: "Bamboo Wireless Mouse",
    description: "Sustainable bamboo wireless mouse with recycled plastic components.",
    price: 35.00,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "GreenTech"
    }
  },
  {
    id: "4",
    title: "Solar-Powered Calculator",
    description: "Basic calculator powered by solar energy, no batteries needed.",
    price: 15.00,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "EcoCalc"
    }
  },
  
  // Clothing (4 products)
  {
    id: "5",
    title: "Organic Cotton T-Shirt",
    description: "100% organic cotton t-shirt, sustainably made and comfortable.",
    price: 25.00,
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop",
    seller: {
      name: "GreenWear"
    }
  },
  {
    id: "6",
    title: "Recycled Denim Jacket",
    description: "Vintage-style jacket made from 100% recycled denim.",
    price: 65.00,
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop",
    seller: {
      name: "EcoFashion"
    }
  },
  {
    id: "7",
    title: "Hemp Backpack",
    description: "Durable hemp backpack with recycled zippers and straps.",
    price: 55.00,
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop",
    seller: {
      name: "SustainableBags"
    }
  },
  {
    id: "8",
    title: "Bamboo Fiber Socks",
    description: "Soft and breathable socks made from bamboo fiber.",
    price: 18.00,
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop",
    seller: {
      name: "EcoSocks"
    }
  },
  
  // Home & Garden (4 products)
  {
    id: "9",
    title: "Vintage Wooden Chair",
    description: "Beautifully restored vintage wooden chair, perfect for any home.",
    price: 75.00,
    category: "Home & Garden",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    seller: {
      name: "EcoRestore"
    }
  },
  {
    id: "10",
    title: "Indoor Herb Garden Kit",
    description: "Complete kit for growing herbs indoors with organic seeds.",
    price: 30.00,
    category: "Home & Garden",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    seller: {
      name: "GreenThumb"
    }
  },
  {
    id: "11",
    title: "Bamboo Kitchen Utensils",
    description: "Set of 6 bamboo kitchen utensils, sustainable and durable.",
    price: 20.00,
    category: "Home & Garden",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    seller: {
      name: "EcoKitchen"
    }
  },
  {
    id: "12",
    title: "Compost Bin",
    description: "Indoor compost bin for organic waste, helps reduce landfill waste.",
    price: 40.00,
    category: "Home & Garden",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    seller: {
      name: "CompostPro"
    }
  },
  
  // Books (3 products)
  {
    id: "13",
    title: "Sustainable Living Guide",
    description: "Comprehensive guide to eco-friendly living practices.",
    price: 15.00,
    category: "Books",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
    seller: {
      name: "EcoBooks"
    }
  },
  {
    id: "14",
    title: "Zero Waste Cookbook",
    description: "Delicious recipes for reducing food waste at home.",
    price: 22.00,
    category: "Books",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
    seller: {
      name: "GreenCooking"
    }
  },
  {
    id: "15",
    title: "Climate Change Solutions",
    description: "Practical solutions for individuals to combat climate change.",
    price: 18.00,
    category: "Books",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
    seller: {
      name: "ClimateAction"
    }
  },
  
  // Sports & Outdoors (4 products)
  {
    id: "16",
    title: "Recycled Yoga Mat",
    description: "Non-toxic yoga mat made from recycled materials.",
    price: 40.00,
    category: "Sports & Outdoors",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
    seller: {
      name: "EcoFitness"
    }
  },
  {
    id: "17",
    title: "Bamboo Water Bottle",
    description: "Insulated bamboo water bottle with stainless steel interior.",
    price: 28.00,
    category: "Sports & Outdoors",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
    seller: {
      name: "HydrateGreen"
    }
  },
  {
    id: "18",
    title: "Eco-Friendly Running Shoes",
    description: "Running shoes made from recycled ocean plastic.",
    price: 85.00,
    category: "Sports & Outdoors",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
    seller: {
      name: "OceanShoes"
    }
  },
  {
    id: "19",
    title: "Solar Camping Lantern",
    description: "Portable solar-powered lantern for camping and outdoor activities.",
    price: 35.00,
    category: "Sports & Outdoors",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
    seller: {
      name: "OutdoorSolar"
    }
  },
  
  // Toys & Games (3 products)
  {
    id: "20",
    title: "Wooden Building Blocks",
    description: "Natural wooden building blocks made from sustainable forests.",
    price: 32.00,
    category: "Toys & Games",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "EcoToys"
    }
  },
  {
    id: "21",
    title: "Recycled Cardboard Puzzle",
    description: "Educational puzzle made from 100% recycled cardboard.",
    price: 12.00,
    category: "Toys & Games",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "PuzzleGreen"
    }
  },
  {
    id: "22",
    title: "Bamboo Chess Set",
    description: "Handcrafted chess set made from sustainable bamboo.",
    price: 45.00,
    category: "Toys & Games",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "BambooGames"
    }
  },
  
  // Health & Beauty (4 products)
  {
    id: "23",
    title: "Organic Face Cream",
    description: "Natural face cream with organic ingredients, no harmful chemicals.",
    price: 28.00,
    category: "Health & Beauty",
    imageUrl: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=200&fit=crop",
    seller: {
      name: "NaturalBeauty"
    }
  },
  {
    id: "24",
    title: "Bamboo Toothbrush Set",
    description: "Set of 4 bamboo toothbrushes with biodegradable bristles.",
    price: 15.00,
    category: "Health & Beauty",
    imageUrl: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=200&fit=crop",
    seller: {
      name: "EcoDental"
    }
  },
  {
    id: "25",
    title: "Reusable Makeup Remover Pads",
    description: "Washable cotton pads for makeup removal, reduces waste.",
    price: 20.00,
    category: "Health & Beauty",
    imageUrl: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=200&fit=crop",
    seller: {
      name: "BeautyEco"
    }
  },
  {
    id: "26",
    title: "Natural Shampoo Bar",
    description: "Solid shampoo bar with natural ingredients, plastic-free packaging.",
    price: 12.00,
    category: "Health & Beauty",
    imageUrl: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=200&fit=crop",
    seller: {
      name: "SolidBeauty"
    }
  },
  
  // Automotive (3 products)
  {
    id: "27",
    title: "Bike Phone Mount",
    description: "Eco-friendly phone mount for bicycles made from recycled materials.",
    price: 25.00,
    category: "Automotive",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "BikeEco"
    }
  },
  {
    id: "28",
    title: "Electric Car Charging Cable",
    description: "High-quality charging cable for electric vehicles.",
    price: 75.00,
    category: "Automotive",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "EVCharging"
    }
  },
  {
    id: "29",
    title: "Bamboo Car Dashboard Organizer",
    description: "Sustainable dashboard organizer made from bamboo.",
    price: 35.00,
    category: "Automotive",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "CarEco"
    }
  },
  
  // Other (3 products)
  {
    id: "30",
    title: "Reusable Shopping Bags",
    description: "Set of 5 cotton shopping bags to reduce plastic waste.",
    price: 22.00,
    category: "Other",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "BagEco"
    }
  },
  {
    id: "31",
    title: "Beeswax Food Wraps",
    description: "Natural alternative to plastic wrap, made from organic cotton and beeswax.",
    price: 18.00,
    category: "Other",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "WrapEco"
    }
  },
  {
    id: "32",
    title: "Solar-Powered Watch",
    description: "Eco-friendly watch powered by solar energy, no battery replacement needed.",
    price: 65.00,
    category: "Other",
    imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
    seller: {
      name: "SolarTime"
    }
  }
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const { getTotalItems } = useCart()
  const cartItemCount = getTotalItems()
  const searchParams = useSearchParams()

  // Handle URL parameters
  useEffect(() => {
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    
    if (search) {
      setSearchQuery(search)
    }
    if (category) {
      setSelectedCategory(category)
    }
  }, [searchParams])

  const filteredProducts = demoProducts.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    const matchesSearch = searchQuery === "" || 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Custom Header for Products Page */}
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
              <Link href="/dashboard" className="text-primary-dark hover:text-primary-medium text-sm sm:text-base">
                Dashboard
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
              <Link href="/products/new" className="bg-primary-dark text-white px-3 sm:px-4 py-2 rounded-md hover:bg-primary-medium text-sm sm:text-base">
                Add Product
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Search and Filter Section */}
      <section className="bg-white py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 sm:mb-6">
            <SearchBar onSearch={handleSearch} />
          </div>
          <CategoryFilter 
            onCategoryChange={handleCategoryChange} 
            selectedCategory={selectedCategory}
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-0">
            <h2 className="text-xl sm:text-2xl font-bold text-primary-dark">
              {selectedCategory === "All" ? "All Products" : selectedCategory}
            </h2>
            <span className="text-sm sm:text-base text-primary-medium">
              {filteredProducts.length} products found
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
