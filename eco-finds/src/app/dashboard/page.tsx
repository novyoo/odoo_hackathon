"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { usePurchases } from "@/contexts/PurchaseContext"

export default function DashboardPage() {
  const { user, isLoading, logout } = useAuth()
  const { getRecentPurchases, getRecentActivity } = usePurchases()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const recentPurchases = getRecentPurchases(3)
  const recentActivity = getRecentActivity(5)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'purchase':
        return '🛒'
      case 'login':
        return '🔐'
      case 'signup':
        return '👤'
      case 'product_added':
        return '➕'
      case 'cart_updated':
        return '🛍️'
      default:
        return '📝'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="text-3xl font-bold text-primary-dark">
                EcoFinds
              </Link>
            </div>
            <nav className="flex space-x-4">
              <Link href="/products" className="text-primary-dark hover:text-primary-medium">
                Browse Products
              </Link>
              <Link href="/products/new" className="bg-primary-dark text-white px-4 py-2 rounded-md hover:bg-primary-medium">
                Add Product
              </Link>
              <button 
                onClick={handleLogout}
                className="text-primary-dark hover:text-primary-medium"
              >
                Sign Out
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.name}!
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your sustainable marketplace activity
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* My Listings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              My Listings
            </h3>
            <p className="text-gray-600 mb-4">
              Manage your products for sale
            </p>
            <Link
              href="/products/my"
              className="inline-flex items-center text-primary-dark hover:text-primary-medium font-medium"
            >
              View all listings →
            </Link>
          </div>

          {/* My Cart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              My Cart
            </h3>
            <p className="text-gray-600 mb-4">
              Items you want to purchase
            </p>
            <Link
              href="/cart"
              className="inline-flex items-center text-primary-dark hover:text-primary-medium font-medium"
            >
              View cart →
            </Link>
          </div>

          {/* My Purchases */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              My Purchases
            </h3>
            <p className="text-gray-600 mb-4">
              Items you have bought
            </p>
            <Link
              href="/purchases"
              className="inline-flex items-center text-primary-dark hover:text-primary-medium font-medium"
            >
              View purchases →
            </Link>
          </div>
        </div>

        {/* Recent Purchases */}
        {recentPurchases.length > 0 && (
          <div className="mt-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Recent Purchases
              </h2>
              <Link
                href="/purchases"
                className="text-primary-dark hover:text-primary-medium font-medium text-sm"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPurchases.map((purchase) => (
                <div key={purchase.id} className="bg-white rounded-lg shadow-md p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">
                        Order #{purchase.orderId}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {formatDate(purchase.purchaseDate)}
                      </p>
                    </div>
                    <span className="text-lg font-bold text-primary-dark">
                      ${purchase.finalTotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {purchase.items.slice(0, 2).map((item) => (
                      <div key={item.id} className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                          {item.imageUrl ? (
                            <img 
                              src={item.imageUrl} 
                              alt={item.title}
                              className="w-full h-full object-cover rounded"
                            />
                          ) : (
                            <span className="text-gray-400 text-xs">📦</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-gray-900 truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                    {purchase.items.length > 2 && (
                      <p className="text-xs text-gray-500">
                        +{purchase.items.length - 2} more items
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Recent Activity
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            {recentActivity.length > 0 ? (
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="text-lg">{getActivityIcon(activity.type)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.title}
                      </p>
                      <p className="text-sm text-gray-600">
                        {activity.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No recent activity yet. Start by adding a product or browsing the marketplace!
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
