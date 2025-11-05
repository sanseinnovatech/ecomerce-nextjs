import type { Product } from './types'
import products from '@/data/products.json'

export async function getAllProducts(): Promise<Product[]> {
  // Simulasikan latensi
  await new Promise(r => setTimeout(r, 150))
  return products as Product[]
}
