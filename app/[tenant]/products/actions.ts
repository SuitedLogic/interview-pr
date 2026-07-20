'use server'

import { db } from '@/lib/db'

export async function addToCart(input: {
  tenant: string
  productId: string
  qty: number
}) {
  await db.cart.addItem({
    tenantId: input.tenant,
    userId: 'current-user',
    productId: input.productId,
    qty: input.qty,
  })

  return { ok: true }
}
