'use client'

import useSWR from 'swr'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Product } from '@/lib/types'
import { addToCart } from '@/lib/cart'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function ProductsPage() {
  const { data, error } = useSWR<Product[]>('/api/products', fetcher)
  const [q, setQ] = useState('')
  const [minPrice, setMinPrice] = useState<number | ''>('')
  const [maxPrice, setMaxPrice] = useState<number | ''>('')

  const products = useMemo(() => {
    if (!data) return []
    return data.filter(p => {
      const okQuery = p.name.toLowerCase().includes(q.toLowerCase())
      const okMin = minPrice === '' || p.price >= Number(minPrice)
      const okMax = maxPrice === '' || p.price <= Number(maxPrice)
      return okQuery && okMin && okMax
    })
  }, [data, q, minPrice, maxPrice])

  if (error) return <div>Gagal memuat produk.</div>
  if (!data) return <div>Memuat...</div>

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Produk</h1>

      <div className="card grid md:grid-cols-4 gap-3">
        <input
          placeholder="Cari nama produk..."
          className="border rounded-xl px-3 py-2 md:col-span-2"
          value={q} onChange={e=>setQ(e.target.value)}
        />
        <input type="number" placeholder="Min Harga" className="border rounded-xl px-3 py-2"
          value={minPrice} onChange={e=>setMinPrice(e.target.value === '' ? '' : Number(e.target.value))} />
        <input type="number" placeholder="Max Harga" className="border rounded-xl px-3 py-2"
          value={maxPrice} onChange={e=>setMaxPrice(e.target.value === '' ? '' : Number(e.target.value))} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => (
          <article key={p.id} className="card flex flex-col">
            <div className="aspect-video rounded-xl bg-gradient-to-br from-brand/20 to-brand/5 mb-3 flex items-center justify-center text-5xl">🛍️</div>
            <h2 className="font-semibold">{p.name}</h2>
            <p className="text-sm opacity-80">{p.description}</p>
            <div className="mt-auto flex items-center justify-between pt-3">
              <span className="badge">Rp {p.price.toLocaleString('id-ID')}</span>
              <div className="flex gap-2">
                <Link className="btn" href={`/products/${p.slug}`}>Detail</Link>
                <button className="btn btn-primary" onClick={() => addToCart(p)}>Tambah</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
