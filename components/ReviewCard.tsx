import Link from 'next/link'
import { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StarRating from '@/components/StarRating'

export default function ReviewCard({ review, showProduct = true }: { review: Review; showProduct?: boolean }) {
  const title = getMetafieldValue(review.metadata?.review_title) || review.title
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name)
  const rating = review.metadata?.rating
  const content = getMetafieldValue(review.metadata?.review_content)
  const product = review.metadata?.product
  const verified = review.metadata?.verified_purchase

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-lg text-gray-900">{title}</h3>
          {reviewerName && (
            <p className="text-sm text-gray-600 mt-1">
              by {reviewerName}
              {verified && (
                <span className="ml-2 text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                  ✓ Verified
                </span>
              )}
            </p>
          )}
        </div>
        {typeof rating === 'number' && <StarRating rating={rating} />}
      </div>
      {content && <p className="text-gray-700 mt-3 leading-relaxed">{content}</p>}
      {showProduct && product && (
        <Link
          href={`/products/${product.slug}`}
          className="inline-block mt-4 text-sm text-brand-600 hover:text-brand-700 font-medium"
        >
          View Product: {product.title} →
        </Link>
      )}
    </div>
  )
}