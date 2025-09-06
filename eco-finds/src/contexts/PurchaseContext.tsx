"use client"

import { createContext, useContext, useState, ReactNode, useEffect } from "react"

interface PurchaseItem {
  id: string
  productId: string
  title: string
  price: number
  quantity: number
  imageUrl?: string
  seller: {
    name: string
  }
}

interface Purchase {
  id: string
  orderId: string
  items: PurchaseItem[]
  total: number
  tax: number
  shipping: number
  finalTotal: number
  paymentMethod: string
  status: 'completed' | 'processing' | 'shipped' | 'delivered'
  purchaseDate: string
  deliveryDate?: string
}

interface Activity {
  id: string
  type: 'purchase' | 'login' | 'signup' | 'product_added' | 'cart_updated'
  title: string
  description: string
  timestamp: string
  data?: any
}

interface PurchaseContextType {
  purchases: Purchase[]
  activities: Activity[]
  addPurchase: (purchase: Omit<Purchase, 'id' | 'purchaseDate'>) => void
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void
  getRecentPurchases: (limit?: number) => Purchase[]
  getRecentActivity: (limit?: number) => Activity[]
}

const PurchaseContext = createContext<PurchaseContextType | undefined>(undefined)

export function PurchaseProvider({ children }: { children: ReactNode }) {
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [activities, setActivities] = useState<Activity[]>([])

  useEffect(() => {
    // Load data from localStorage
    const storedPurchases = localStorage.getItem('ecofinds-purchases')
    const storedActivities = localStorage.getItem('ecofinds-activities')
    
    if (storedPurchases) {
      setPurchases(JSON.parse(storedPurchases))
    } else {
      // Add some demo activities if none exist
      const demoActivities: Activity[] = [
        {
          id: 'demo-1',
          type: 'signup',
          title: 'Account Created',
          description: 'Welcome to EcoFinds! Your account has been created successfully.',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
        },
        {
          id: 'demo-2',
          type: 'product_added',
          title: 'Product Added to Cart',
          description: 'Solar Phone Charger added to your cart',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() // 1 day ago
        },
        {
          id: 'demo-3',
          type: 'cart_updated',
          title: 'Cart Updated',
          description: 'Bamboo Wireless Mouse added to your cart',
          timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() // 12 hours ago
        }
      ]
      setActivities(demoActivities)
      localStorage.setItem('ecofinds-activities', JSON.stringify(demoActivities))
    }
    
    if (storedActivities) {
      setActivities(JSON.parse(storedActivities))
    }
  }, [])

  const addPurchase = (purchaseData: Omit<Purchase, 'id' | 'purchaseDate'>) => {
    const newPurchase: Purchase = {
      ...purchaseData,
      id: `purchase-${Date.now()}`,
      purchaseDate: new Date().toISOString()
    }
    
    setPurchases(prev => {
      const updated = [newPurchase, ...prev]
      localStorage.setItem('ecofinds-purchases', JSON.stringify(updated))
      return updated
    })

    // Add activity for the purchase
    addActivity({
      type: 'purchase',
      title: 'Purchase Completed',
      description: `Order ${purchaseData.orderId} - ${purchaseData.items.length} items for $${purchaseData.finalTotal.toFixed(2)}`,
      data: { orderId: purchaseData.orderId, total: purchaseData.finalTotal }
    })
  }

  const addActivity = (activityData: Omit<Activity, 'id' | 'timestamp'>) => {
    const newActivity: Activity = {
      ...activityData,
      id: `activity-${Date.now()}`,
      timestamp: new Date().toISOString()
    }
    
    setActivities(prev => {
      const updated = [newActivity, ...prev]
      localStorage.setItem('ecofinds-activities', JSON.stringify(updated))
      return updated
    })
  }

  const getRecentPurchases = (limit: number = 5) => {
    return purchases.slice(0, limit)
  }

  const getRecentActivity = (limit: number = 10) => {
    return activities.slice(0, limit)
  }

  return (
    <PurchaseContext.Provider value={{
      purchases,
      activities,
      addPurchase,
      addActivity,
      getRecentPurchases,
      getRecentActivity
    }}>
      {children}
    </PurchaseContext.Provider>
  )
}

export function usePurchases() {
  const context = useContext(PurchaseContext)
  if (context === undefined) {
    throw new Error("usePurchases must be used within a PurchaseProvider")
  }
  return context
}
