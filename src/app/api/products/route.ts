import { NextRequest } from 'next/server'
import { getAllProducts } from '@/lib/products'

export async function GET(req: NextRequest) {
  const items = await getAllProducts()
  const q = req.nextUrl.searchParams.get('q')?.toLowerCase() ?? ''
  const filtered = q ? items.filter(i => i.name.toLowerCase().includes(q)) : items
  return Response.json(filtered)
}
