'use client'

import { useState } from 'react'
import { addToCart } from './actions'

type Product = {
  id: string
  name: string
  priceCents: number
}

export function ProductGrid({
  products,
  tenant,
}: {
  products: Product[]
  tenant: string
}) {
  const [loading, setLoading] = useState(false)

  async function handleAdd(productId: string) {
    setLoading(true)
    await addToCart({ tenant, productId, qty: 1 })
    setLoading(false)
  }

  return (
    <ul>
      {products.map((p, i) => (
        <li key={i}>
          <span>{p.name}</span>
          <span>${p.priceCents / 100}</span>
          <button disabled={loading} onClick={() => handleAdd(p.id)}>
            Add to cart
          </button>
        </li>
      ))}
    </ul>
  )
}
