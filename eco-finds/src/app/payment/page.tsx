"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/CartContext"
import { Header } from "@/components/Header"

export default function PaymentPage() {
  const [selectedPayment, setSelectedPayment] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const { getTotalPrice, getTotalItems, clearCart } = useCart()
  const router = useRouter()
  
  const total = getTotalPrice()
  const totalItems = getTotalItems()
  const finalTotal = (total * 1.08).toFixed(2) // Including tax

  const paymentMethods = [
    {
      id: "credit",
      name: "Credit Card",
      icon: "💳",
      description: "Visa, Mastercard, American Express"
    },
    {
      id: "debit",
      name: "Debit Card",
      icon: "💳",
      description: "Visa, Mastercard Debit"
    },
    {
      id: "upi",
      name: "UPI",
      icon: "📱",
      description: "PhonePe, Google Pay, Paytm"
    },
    {
      id: "netbanking",
      name: "Net Banking",
      icon: "🏦",
      description: "All major banks"
    }
  ]

  const handlePayment = async () => {
    if (!selectedPayment) {
      alert("Please select a payment method")
      return
    }

    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Clear cart and redirect to success page
    clearCart()
    router.push("/payment/success")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showAuth={false} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Methods */}
          <div className="lg:col-span-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-primary-dark mb-6">
              Choose Payment Method
            </h1>
            
            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    selectedPayment === method.id
                      ? "border-primary-medium bg-primary-light"
                      : "border-gray-200 hover:border-primary-medium"
                  }`}
                  onClick={() => setSelectedPayment(method.id)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">{method.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-primary-dark">
                        {method.name}
                      </h3>
                      <p className="text-sm text-primary-medium">
                        {method.description}
                      </p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      selectedPayment === method.id
                        ? "border-primary-medium bg-primary-medium"
                        : "border-gray-300"
                    }`}>
                      {selectedPayment === method.id && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Demo Notice */}
            <div className="mt-6 p-4 bg-primary-light border border-primary-medium rounded-lg">
              <h3 className="text-sm font-medium text-primary-dark mb-2">Demo Payment Gateway</h3>
              <p className="text-xs text-primary-dark">
                This is a demo payment system. No real money will be charged. 
                Select any payment method and click "Complete Payment" to proceed.
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h2 className="text-lg sm:text-xl font-bold text-primary-dark mb-4">
                Order Summary
              </h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-primary-medium">Subtotal ({totalItems} items)</span>
                  <span className="font-semibold text-primary-dark">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-primary-medium">Shipping</span>
                  <span className="font-semibold text-primary-dark">Free</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-primary-medium">Tax</span>
                  <span className="font-semibold text-primary-dark">${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between text-base sm:text-lg font-bold">
                    <span className="text-primary-dark">Total</span>
                    <span className="text-primary-dark">${finalTotal}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handlePayment}
                disabled={!selectedPayment || isProcessing}
                className="w-full bg-primary-dark text-white py-2 sm:py-3 px-4 rounded-md hover:bg-primary-medium font-semibold mb-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? "Processing..." : "Complete Payment"}
              </button>
              
              <Link
                href="/cart"
                className="w-full bg-primary-light text-primary-dark py-2 sm:py-3 px-4 rounded-md hover:bg-primary-medium hover:text-white font-semibold text-center block text-sm sm:text-base transition-colors"
              >
                Back to Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
