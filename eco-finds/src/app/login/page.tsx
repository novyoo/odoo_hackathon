"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { usePurchases } from "@/contexts/PurchaseContext"
import { Header } from "@/components/Header"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login, isLoading } = useAuth()
  const { addActivity } = usePurchases()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const success = await login(email, password)
    
    if (success) {
      // Add login activity
      addActivity({
        type: 'login',
        title: 'Logged In',
        description: `Successfully logged in as ${email}`
      })
      router.push("/dashboard")
    } else {
      setError("Invalid email or password")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showAuth={false} />

      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Sign in to EcoFinds
            </h2>
            <p className="mt-2 text-center text-sm text-primary-medium">
              Or{" "}
              <Link href="/signup" className="font-medium text-primary-dark hover:text-primary-medium">
                create a new account
              </Link>
            </p>
            
            {/* Demo Credentials */}
            <div className="mt-4 p-4 bg-primary-light border border-primary-medium rounded-md">
              <h3 className="text-sm font-medium text-primary-dark mb-2">Demo Credentials:</h3>
              <p className="text-xs text-primary-dark">Email: demo@ecofinds.com</p>
              <p className="text-xs text-primary-dark">Password: demo123</p>
            </div>
          </div>
          
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-primary-medium text-primary-dark rounded-t-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium focus:z-10 sm:text-sm"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-primary-medium text-primary-dark rounded-b-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium focus:z-10 sm:text-sm"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center">{error}</div>
            )}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-dark hover:bg-primary-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-medium disabled:opacity-50"
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
