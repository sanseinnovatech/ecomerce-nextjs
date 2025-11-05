import Link from 'next/link'

export default function Home() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <section className="card">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Next.js Semi-Kompleks</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Fitur contoh: App Router, API Routes, Dynamic Routes, Client & Server Components,
          keranjang belanja pakai localStorage, dan komponen reusable.
        </p>
        <div className="mt-4 flex gap-2">
          <Link href="/products" className="btn btn-primary">Lihat Produk</Link>
          <Link href="/cart" className="btn ring-1">Keranjang</Link>
        </div>
      </section>

      <section className="card">
        <h2 className="text-xl font-semibold mb-2">API Contoh</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><code>/api/ping</code> — test sederhana</li>
          <li><code>/api/products</code> — data produk demo (mock)</li>
        </ul>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Endpoint API ini digunakan oleh halaman Produk untuk menampilkan daftar item.
        </p>
      </section>
    </div>
  )
}
