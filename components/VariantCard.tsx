import { Variant } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function VariantCard({ variant }: { variant: Variant }) {
  const variantName = getMetafieldValue(variant.metadata?.variant_name) || variant.title
  const sku = getMetafieldValue(variant.metadata?.sku)
  const price = variant.metadata?.price
  const stock = variant.metadata?.stock
  const image = variant.metadata?.image

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-brand-500 transition">
      {image && (
        <div className="aspect-square bg-gray-50">
          <img
            src={`${image.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
            alt={variantName}
            width="200"
            height="200"
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-4">
        <h4 className="font-semibold text-gray-900">{variantName}</h4>
        {sku && <p className="text-xs text-gray-500 mt-1">SKU: {sku}</p>}
        <div className="flex items-center justify-between mt-3">
          {typeof price === 'number' && (
            <span className="font-bold text-gray-900">${price.toFixed(2)}</span>
          )}
          {typeof stock === 'number' && (
            <span className={`text-xs ${stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {stock > 0 ? `${stock} in stock` : 'Out of stock'}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}