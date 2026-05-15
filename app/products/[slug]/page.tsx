// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProduct, getVariantsByProduct, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic'
import VariantCard from '@/components/VariantCard'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  const [variants, reviews] = await Promise.all([
    getVariantsByProduct(product.id),
    getReviewsByProduct(product.id),
  ])

  const name = getMetafieldValue(product.metadata?.name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const price = product.metadata?.price
  const image = product.metadata?.featured_image
  const gallery = product.metadata?.gallery || []
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const sku = getMetafieldValue(product.metadata?.sku)
  const category = product.metadata?.category

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (r.metadata?.rating || 0), 0) / reviews.length
    : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-8">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-brand-600">Products</Link>
        {category && (
          <>
            <span className="mx-2">/</span>
            <Link href={`/categories/${category.slug}`} className="hover:text-brand-600">
              {category.title}
            </Link>
          </>
        )}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          {image && (
            <div className="aspect-square bg-white rounded-2xl overflow-hidden mb-4">
              <img
                src={`${image.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={name}
                width="600"
                height="600"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {gallery.map((img, i) => (
                <div key={i} className="aspect-square bg-white rounded-lg overflow-hidden">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${name} ${i + 1}`}
                    width="150"
                    height="150"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block text-sm text-brand-600 hover:text-brand-700 font-semibold mb-3"
            >
              {category.title}
            </Link>
          )}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{name}</h1>

          {reviews.length > 0 && (
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={Math.round(avgRating)} />
              <span className="text-sm text-gray-600">
                {avgRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}

          {typeof price === 'number' && (
            <div className="text-4xl font-bold text-gray-900 mb-6">${price.toFixed(2)}</div>
          )}

          <div className="flex items-center gap-3 mb-6">
            {inventoryStatus && (
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                inventoryStatus === 'In Stock' ? 'bg-green-100 text-green-700' :
                inventoryStatus === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
                inventoryStatus === 'Out of Stock' ? 'bg-red-100 text-red-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {inventoryStatus}
              </span>
            )}
            {sku && <span className="text-sm text-gray-500">SKU: {sku}</span>}
          </div>

          {description && (
            <div className="prose prose-gray max-w-none mb-8">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{description}</p>
            </div>
          )}

          <button className="w-full bg-brand-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-brand-700 transition">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Variants */}
      {variants.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Variants</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {variants.map((variant) => (
              <VariantCard key={variant.id} variant={variant} />
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews ({reviews.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}