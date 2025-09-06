"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useCart } from "@/contexts/CartContext"

interface Product {
  id: string
  title: string
  description: string
  price: number
  originalPrice?: number
  imageUrl?: string
  category: string
  seller: {
    name: string
  }
  rating?: number
  badge?: string
  badgeColor?: string
}

interface ProductCardProps {
  product: Product
  variant?: "default" | "featured"
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = async () => {
    setIsAddingToCart(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    addToCart(product)
    setIsAddingToCart(false)
  }

  if (variant === "featured") {
    return (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        {/* Product Image */}
        <div className="relative h-48 bg-gray-200">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.title}
              width={300}
              height={200}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-primary-light flex flex-col items-center justify-center">
              <svg className="w-12 h-12 text-primary-medium mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-primary-medium text-xs font-medium">Eco Product</span>
            </div>
          )}
          {product.badge && (
            <div className="absolute top-3 left-3">
              <span className={`${product.badgeColor || 'bg-primary-dark'} text-white px-2 py-1 rounded-full text-xs font-medium`}>
                {product.badge}
              </span>
            </div>
          )}
          <div className="absolute top-3 right-3">
            <button className="p-2 rounded-full bg-white/80 hover:bg-white transition-colors">
              <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="p-6">
          <div className="text-primary-medium text-sm font-medium mb-2">{product.category}</div>
          <h3 className="text-lg font-bold text-primary-dark mb-2">{product.title}</h3>
          
          {/* Rating */}
          {product.rating && (
            <div className="flex items-center mb-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-4 w-4 ${i < product.rating! ? 'text-primary-cream' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="ml-2 text-sm text-primary-medium">({product.rating}/5)</span>
            </div>
          )}
          
          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <span className="text-xl font-bold text-primary-dark">${product.price}</span>
              {product.originalPrice && (
                <span className="ml-2 text-sm text-gray-500 line-through">${product.originalPrice}</span>
              )}
            </div>
            <button 
              onClick={handleAddToCart}
              disabled={isAddingToCart}
              className="bg-primary-dark text-white p-2 rounded-lg hover:bg-primary-medium transition-colors disabled:opacity-50"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Default variant
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-w-16 aspect-h-9">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={300}
            height={200}
            className="w-full h-40 sm:h-48 object-cover"
          />
        ) : (
          <div className="w-full h-40 sm:h-48 bg-primary-light flex flex-col items-center justify-center">
            <svg className="w-8 h-8 text-primary-medium mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-primary-medium text-xs font-medium">Eco Product</span>
          </div>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="text-base sm:text-lg font-semibold text-primary-dark mb-2 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-primary-medium text-xs sm:text-sm mb-2 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs sm:text-sm text-primary-medium">{product.category}</span>
          <span className="text-xs sm:text-sm text-primary-medium">by {product.seller.name}</span>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
          <span className="text-lg sm:text-xl font-bold text-primary-dark">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex space-x-2 w-full sm:w-auto">
            <Link
              href={`/products/${product.id}`}
              className="bg-primary-medium text-white px-2 sm:px-3 py-1 sm:py-2 rounded-md text-xs sm:text-sm hover:bg-primary-dark transition-colors flex-1 sm:flex-none text-center"
            >
              View
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={isAddingToCart}
              className="bg-primary-dark text-white px-2 sm:px-3 py-1 sm:py-2 rounded-md text-xs sm:text-sm hover:bg-primary-medium transition-colors disabled:opacity-50 flex-1 sm:flex-none"
            >
              {isAddingToCart ? "Adding..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
