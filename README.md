# Next.js Semi-Kompleks

Template Next.js (App Router + TypeScript + Tailwind) siap jalan untuk demo e-commerce sederhana:
- Daftar produk dari API mock
- Detail produk (dynamic route)
- Keranjang belanja (localStorage) + perhitungan total
- Middleware contoh (set cookie)
- Tailwind CSS pre-configured

## Cara Menjalankan
1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Jalankan development server**
   ```bash
   npm run dev
   ```
3. Buka **http://localhost:3000**

> Catatan: Tidak ada database. Data produk mock berada di `src/data/products.json` dan disajikan lewat `/api/products`.

## Struktur Direktori
- `src/app` – App Router (pages, API routes)
- `src/components` – Komponen UI
- `src/lib` – utilitas (cart, types, products)
- `src/data/products.json` – data mock

## Build Production
```bash
npm run build
npm start
```

## Lisensi
MIT
