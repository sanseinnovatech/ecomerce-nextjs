export type Product = {
  id: string
  slug: string
  name: string
  description: string
  price: number
}

export type CartItem = Product & { qty: number }
