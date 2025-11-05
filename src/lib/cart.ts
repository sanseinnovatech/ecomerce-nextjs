import type { Product, CartItem } from './types'

const KEY = 'demo-cart-v1'

function dispatchChanged() {
  window.dispatchEvent(new CustomEvent('cart:changed'))
}

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) as CartItem[] : []
  } catch {
    return []
  }
}

function setCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items))
  dispatchChanged()
}

export function addToCart(p: Product) {
  const cart = getCart()
  const idx = cart.findIndex(i => i.id === p.id)
  if (idx === -1) cart.push({ ...p, qty: 1 })
  else cart[idx].qty += 1
  setCart(cart)
}

export function updateQty(id: string, qty: number) {
  const cart = getCart()
  const idx = cart.findIndex(i => i.id === id)
  if (idx !== -1) {
    cart[idx].qty = Math.max(1, qty || 1)
    setCart(cart)
  }
}

export function removeFromCart(id: string) {
  const cart = getCart().filter(i => i.id !== id)
  setCart(cart)
}

export function clearCart() {
  setCart([])
}
