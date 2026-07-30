import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/db', () => ({
  db: {
    cart: {
      addItem: vi.fn().mockResolvedValue({ ok: true }),
    },
  },
}))

import { db } from '@/lib/db'
import { addToCart } from './actions'

describe('addToCart', () => {
  it('adds an item to the cart', async () => {
    const result = await addToCart({ tenant: 'acme', productId: 'p_1', qty: 1 })
    expect(result).toEqual({ ok: true })
  })

  it('forwards the quantity', async () => {
    await addToCart({ tenant: 'acme', productId: 'p_1', qty: 3 })
    expect(db.cart.addItem).toHaveBeenCalledWith(
      expect.objectContaining({ qty: 3 }),
    )
  })
})
