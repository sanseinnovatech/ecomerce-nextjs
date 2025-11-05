import { notFound } from 'next/navigation'
import { getAllProducts } from '@/lib/products'
import { AddToCartButton } from '@/components/AddToCartButton'

export async function generateStaticParams() {
  const items = await getAllProducts()
  return items.map(i => ({ slug: i.slug }))
}

export default async function ProductDetail({ params }: { params: { slug: string } }) {
  const items = await getAllProducts()
  const product = items.find(i => i.slug === params.slug)
  if (!product) return notFound()

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="aspect-video rounded-2xl bg-gradient-to-br from-brand/20 to-brand/5 flex items-center justify-center text-7xl">🛒</div>
      <div className="card">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="opacity-80 mt-2">{product.description}</p>
        <p className="mt-4 text-2xl font-semibold">Rp {product.price.toLocaleString('id-ID')}</p>
        <div className="mt-6">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  )
}
