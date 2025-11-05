export const dynamic = 'force-static'

export default function AboutPage() {
  return (
    <div className="prose dark:prose-invert max-w-none">
      <h1>Tentang Proyek</h1>
      <p>Ini adalah template Next.js sederhana namun cukup lengkap untuk dipakai sebagai pondasi proyek web kecil/menengah.</p>
      <ul>
        <li>App Router + TypeScript</li>
        <li>Tailwind CSS pre-configured</li>
        <li>API Routes untuk mock data</li>
        <li>Keranjang belanja dengan localStorage</li>
        <li>Dynamic route <code>/products/[slug]</code></li>
      </ul>
    </div>
  )
}
