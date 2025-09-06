"use client"

import Link from "next/link"
import { useCart } from "@/contexts/CartContext"

interface HeaderProps {
  showAuth?: boolean
}

export function Header({ showAuth = true }: HeaderProps) {
  const { getTotalItems } = useCart()
  const cartItemCount = getTotalItems()

  return (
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
            {showAuth && (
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
  )
}
