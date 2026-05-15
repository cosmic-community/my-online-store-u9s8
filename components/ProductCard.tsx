import Link from 'next/link'
import { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProductCard({ product }: { product: Product }) {
  const name = getMetafieldValue(product.metadata?.name) || product.title
  const price = product.metadata?.price
  const image = product.metadata?.featured_image
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      <div className="aspect-square bg-gray-100 overflow-hidden">
        {image && (
          <img
            src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            width="300"
            height="300"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors">
          {name}
        </h3>
        <div className="flex items-center justify-between mt-3">
          {typeof price === 'number' && (
            <span className="text-xl font-bold text-gray-900">${price.toFixed(2)}</span>
          )}
          {inventoryStatus && (
            <span className={`text-xs px-2 py-1 rounded-full ${
              inventoryStatus === 'In Stock' ? 'bg-green-100 text-green-700' :
              inventoryStatus === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
              inventoryStatus === 'Out of Stock' ? 'bg-red-100 text-red-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {inventoryStatus}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}