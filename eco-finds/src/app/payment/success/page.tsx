"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { useCart } from "@/contexts/CartContext"
import { usePurchases } from "@/contexts/PurchaseContext"

export default function PaymentSuccessPage() {
  const [orderId] = useState(() => `ECO-${Date.now()}`)
  const { cartItems, getTotalPrice, clearCart } = useCart()
  const { addPurchase } = usePurchases()

  useEffect(() => {
    // Save purchase data when component mounts
    if (cartItems.length > 0) {
      const total = getTotalPrice()
      const tax = total * 0.08
      const shipping = 0
      const finalTotal = total + tax + shipping

      const purchaseData = {
        orderId,
        items: cartItems.map(item => ({
          id: item.id,
          productId: item.product.id,
          title: item.product.title,
          price: item.product.price,
          quantity: item.quantity,
          imageUrl: item.product.imageUrl,
          seller: item.product.seller
        })),
        total,
        tax,
        shipping,
        finalTotal,
        paymentMethod: 'Demo Payment Gateway',
        status: 'completed' as const
      }

      addPurchase(purchaseData)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="text-2xl sm:text-3xl font-bold text-green-600">
                EcoFinds
              </Link>
              <span className="ml-2 text-xs sm:text-sm text-gray-500 hidden sm:inline">Sustainable Marketplace</span>
            </div>
            <nav className="flex space-x-4">
              <Link href="/products" className="text-gray-700 hover:text-green-600 text-sm sm:text-base">
                Browse Products
              </Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-green-600 text-sm sm:text-base">
                Dashboard
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          {/* Success Icon */}
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Payment Successful! 🎉
          </h1>
          
          <p className="text-gray-600 mb-6">
            Thank you for your purchase! Your order has been confirmed and will be processed shortly.
          </p>

          {/* Order Details */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Order Details</h3>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Order ID:</span> {orderId}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Payment Method:</span> Demo Payment Gateway
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Status:</span> 
              <span className="text-green-600 font-semibold ml-1">Confirmed</span>
            </p>
          </div>

          {/* Demo Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Demo Purchase</h3>
            <p className="text-xs text-blue-700">
              This was a demo purchase. No real money was charged and no actual products will be shipped.
              This is for demonstration purposes only.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 font-semibold text-sm sm:text-base"
            >
              Continue Shopping
            </Link>
            <Link
              href="/dashboard"
              className="bg-gray-600 text-white px-6 py-3 rounded-md hover:bg-gray-700 font-semibold text-sm sm:text-base"
            >
              View Dashboard
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              You will receive a confirmation email shortly. 
              For any questions, please contact our support team.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
