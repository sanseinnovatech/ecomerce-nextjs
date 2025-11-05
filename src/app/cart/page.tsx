'use client'

import { useEffect, useState } from 'react'
import type { CartItem } from '@/lib/types'
import { getCart, removeFromCart, updateQty, clearCart } from '@/lib/cart'

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    setCart(getCart())
    const onChange = () => setCart(getCart())
    window.addEventListener('cart:changed', onChange)
    return () => window.removeEventListener('cart:changed', onChange)
  }, [])

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Keranjang</h1>

      {cart.length === 0 ? (
        <div className="card">Belum ada item di keranjang.</div>
      ) : (
        <div className="card">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2">Produk</th>
                <th>Harga</th>
                <th>Qty</th>
                <th className="text-right">Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="py-2">{item.name}</td>
                  <td>Rp {item.price.toLocaleString('id-ID')}</td>
                  <td>
                    <input
                      type="number" min={1} className="w-16 border rounded px-2 py-1"
                      value={item.qty}
                      onChange={e => updateQty(item.id, Number(e.target.value))}
                    />
                  </td>
                  <td className="text-right">Rp {(item.qty * item.price).toLocaleString('id-ID')}</td>
                  <td>
                    <button className="text-red-500 hover:underline" onClick={() => removeFromCart(item.id)}>Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex items-center justify-between mt-4">
            <button className="btn" onClick={clearCart}>Kosongkan</button>
            <div className="text-right">
              <div className="text-lg font-semibold">Total: Rp {total.toLocaleString('id-ID')}</div>
              <button className="btn btn-primary mt-2" onClick={() => alert('Checkout dummy')}>Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
