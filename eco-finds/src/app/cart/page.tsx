"use client"

import Link from "next/link"
import { useCart } from "@/contexts/CartContext"

export default function CartPage() {
  const { cartItems, removeFromCart, getTotalPrice, getTotalItems } = useCart()
  const total = getTotalPrice()
  const totalItems = getTotalItems()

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
            <nav className="flex flex-wrap justify-center sm:justify-end space-x-2 sm:space-x-4">
              <Link href="/products" className="text-primary-dark hover:text-primary-medium text-sm sm:text-base">
                Browse Products
              </Link>
              <Link href="/dashboard" className="text-primary-dark hover:text-primary-medium text-sm sm:text-base">
                Dashboard
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
          Shopping Cart ({totalItems} items)
        </h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 text-center">
            <div className="mb-4 sm:mb-6">
              <svg className="mx-auto h-16 w-16 sm:h-24 sm:w-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
            </div>
            <p className="text-gray-500 text-base sm:text-lg mb-3 sm:mb-4">Your cart is empty</p>
            <p className="text-gray-400 text-sm mb-4 sm:mb-6">Add some sustainable products to get started!</p>
            <Link
              href="/products"
              className="bg-primary-dark text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-primary-medium inline-block text-sm sm:text-base"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-3 sm:space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-md flex items-center justify-center flex-shrink-0">
                        {item.product.imageUrl ? (
                          <img 
                            src={item.product.imageUrl} 
                            alt={item.product.title}
                            className="w-full h-full object-cover rounded-md"
                          />
                        ) : (
                          <span className="text-gray-400 text-xs sm:text-sm">No Image</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                          {item.product.title}
                        </h3>
                        <p className="text-gray-600 text-xs sm:text-sm">
                          by {item.product.seller.name}
                        </p>
                        <p className="text-primary-dark font-bold text-base sm:text-lg">
                          ${item.product.price.toFixed(2)} x {item.quantity}
                        </p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-600 hover:text-red-800 font-medium text-sm sm:text-base self-end sm:self-auto"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 sticky top-4 sm:top-8">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Order Summary
                </h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600">Subtotal ({totalItems} items)</span>
                    <span className="font-semibold">${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-semibold text-primary-dark">Free</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600">Tax</span>
                    <span className="font-semibold">${(total * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between text-base sm:text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary-dark">${(total * 1.08).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <Link
                  href="/payment"
                  className="w-full bg-primary-dark text-white py-2 sm:py-3 px-4 rounded-md hover:bg-primary-medium font-semibold mb-2 text-sm sm:text-base text-center block"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/products"
                  className="w-full bg-gray-300 text-gray-700 py-2 sm:py-3 px-4 rounded-md hover:bg-gray-400 font-semibold text-center block text-sm sm:text-base"
                >
                  Continue Shopping
                </Link>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  This is a demo. No actual payment will be processed.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
