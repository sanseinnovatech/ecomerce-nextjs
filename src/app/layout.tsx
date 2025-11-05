import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Next.js Semi Kompleks',
  description: 'Demo Next.js (App Router + Tailwind + API)',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen">
        <header className="border-b sticky top-0 z-10 bg-white/70 dark:bg-gray-900/70 backdrop-blur">
          <nav className="container-max py-3 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg">🌿 SemiKompleks</Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/products" className="hover:underline">Produk</Link>
              <Link href="/cart" className="hover:underline">Keranjang</Link>
              <Link href="/about" className="hover:underline">Tentang</Link>
              <a href="https://github.com/new" target="_blank" className="btn btn-primary">Upload ke GitHub</a>
            </div>
          </nav>
        </header>
        <main className="container-max py-8">{children}</main>
        <footer className="container-max py-10 border-t mt-10 text-sm opacity-80">
          <p>Made with Next.js App Router + Tailwind. © {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  )
}
