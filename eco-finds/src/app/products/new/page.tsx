"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Header } from "@/components/Header"
import { useAuth } from "@/contexts/AuthContext"

const categories = [
  "Electronics",
  "Clothing",
  "Home & Garden",
  "Books",
  "Sports & Outdoors",
  "Toys & Games",
  "Health & Beauty",
  "Automotive",
  "Other"
]

const subcategories = {
  "Electronics": ["Smartphones", "Laptops", "Tablets", "Headphones", "Cameras", "Gaming", "Accessories"],
  "Clothing": ["Men's", "Women's", "Kids", "Shoes", "Accessories", "Jewelry", "Watches"],
  "Home & Garden": ["Furniture", "Kitchen", "Bathroom", "Garden", "Decor", "Lighting", "Storage"],
  "Books": ["Fiction", "Non-fiction", "Textbooks", "Children's", "Comics", "Magazines", "Audiobooks"],
  "Sports & Outdoors": ["Fitness", "Outdoor Gear", "Team Sports", "Water Sports", "Winter Sports", "Camping", "Hiking"],
  "Toys & Games": ["Action Figures", "Board Games", "Video Games", "Educational", "Puzzles", "Dolls", "Building Sets"],
  "Health & Beauty": ["Skincare", "Makeup", "Hair Care", "Fragrance", "Vitamins", "Fitness", "Personal Care"],
  "Automotive": ["Car Parts", "Accessories", "Tools", "Maintenance", "Electronics", "Interior", "Exterior"],
  "Other": ["Miscellaneous", "Collectibles", "Art", "Crafts", "Vintage", "Antiques", "Handmade"]
}

export default function AddProductPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    subcategory: "",
    price: "",
    imageUrl: ""
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { user } = useAuth()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Reset subcategory when category changes
      ...(name === 'category' && { subcategory: '' })
    }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Use image preview (base64) if file is uploaded, otherwise use imageUrl
      const imageData = imagePreview || formData.imageUrl

      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          imageUrl: imageData,
          sellerId: user?.id || 'demo-seller-1'
        }),
      })

      if (response.ok) {
        router.push("/products")
      } else {
        const data = await response.json()
        setError(data.error || data.details || "An error occurred")
      }
    } catch (error) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showAuth={false} />

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-primary-dark mb-8">
            Add New Product
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-primary-dark mb-2">
                Product Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium text-primary-dark placeholder-primary-medium"
                placeholder="Enter product title"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-primary-dark mb-2">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium text-primary-dark placeholder-primary-medium"
                placeholder="Describe your product in detail"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-primary-dark mb-2">
                Category *
              </label>
              <select
                id="category"
                name="category"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium text-primary-dark placeholder-primary-medium"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {formData.category && subcategories[formData.category as keyof typeof subcategories] && (
              <div>
                <label htmlFor="subcategory" className="block text-sm font-medium text-primary-dark mb-2">
                  Subcategory (optional)
                </label>
                <select
                  id="subcategory"
                  name="subcategory"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium text-primary-dark placeholder-primary-medium"
                  value={formData.subcategory}
                  onChange={handleChange}
                >
                  <option value="">Select a subcategory</option>
                  {subcategories[formData.category as keyof typeof subcategories].map((subcategory) => (
                    <option key={subcategory} value={subcategory}>
                      {subcategory}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label htmlFor="price" className="block text-sm font-medium text-primary-dark mb-2">
                Price ($) *
              </label>
              <input
                type="number"
                id="price"
                name="price"
                step="0.01"
                min="0"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium text-primary-dark placeholder-primary-medium"
                placeholder="0.00"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="imageFile" className="block text-sm font-medium text-primary-dark mb-2">
                Product Image (optional)
              </label>
              <input
                type="file"
                id="imageFile"
                name="imageFile"
                accept="image/*"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium text-primary-dark"
                onChange={handleImageChange}
              />
              <p className="mt-1 text-sm text-primary-medium">
                Upload an image file to showcase your product (JPG, PNG, GIF)
              </p>
              
              {imagePreview && (
                <div className="mt-4">
                  <img
                    src={imagePreview}
                    alt="Product preview"
                    className="w-32 h-32 object-cover rounded-md border border-gray-300"
                  />
                </div>
              )}
            </div>

            <div>
              <label htmlFor="imageUrl" className="block text-sm font-medium text-primary-dark mb-2">
                Or Image URL (optional)
              </label>
              <input
                type="url"
                id="imageUrl"
                name="imageUrl"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-medium focus:border-primary-medium text-primary-dark placeholder-primary-medium"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={handleChange}
              />
              <p className="mt-1 text-sm text-primary-medium">
                Alternative: Add an image URL instead of uploading a file
              </p>
            </div>

            {error && (
              <div className="text-red-600 text-sm">{error}</div>
            )}

            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-primary-dark text-white py-2 px-4 rounded-md hover:bg-primary-medium focus:outline-none focus:ring-2 focus:ring-primary-medium focus:ring-offset-2 disabled:opacity-50"
              >
                {isLoading ? "Adding Product..." : "Add Product"}
              </button>
              <Link
                href="/products"
                className="flex-1 bg-primary-light text-primary-dark py-2 px-4 rounded-md hover:bg-primary-medium hover:text-white text-center transition-colors"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
