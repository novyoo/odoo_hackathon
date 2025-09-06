import Image from "next/image"
import Link from "next/link"

interface Product {
  id: string
  title: string
  description: string
  price: number
  imageUrl?: string
  category: string
  seller: {
    name: string
  }
}

interface ProductCardProps {
  product: Product
}

export function SimpleProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-w-16 aspect-h-9">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={300}
            height={200}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">No Image</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">{product.category}</span>
          <span className="text-sm text-gray-500">by {product.seller.name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-green-600">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex space-x-2">
            <Link
              href={`/products/${product.id}`}
              className="bg-gray-600 text-white px-3 py-2 rounded-md text-sm hover:bg-gray-700 transition-colors"
            >
              View
            </Link>
            <Link
              href="/products"
              className="bg-green-600 text-white px-3 py-2 rounded-md text-sm hover:bg-green-700 transition-colors"
            >
              Add to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
