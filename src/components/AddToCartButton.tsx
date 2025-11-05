'use client'

import { addToCart } from '@/lib/cart'
import type { Product } from '@/lib/types'

export function AddToCartButton({ product }: { product: Product }) {
  return (
    <button className="btn btn-primary" onClick={() => addToCart(product)}>
      Tambah ke Keranjang
    </button>
  )
}
