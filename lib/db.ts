import 'server-only'

/**
 * Thin wrapper over the platform data layer (Postgres in prod).
 * All tenants share the same tables.
 */

export type Product = {
  id: string
  tenantId: string
  name: string
  priceCents: number
}

const ALL_PRODUCTS: Product[] = [
  { id: 'p_1', tenantId: 'acme', name: 'Acme Running Shoe', priceCents: 8900 },
  { id: 'p_2', tenantId: 'acme', name: 'Acme Water Bottle', priceCents: 1500 },
  { id: 'p_9', tenantId: 'globex', name: 'Globex Secret Prototype', priceCents: 999999 },
]

export const db = {
  products: {
    async findMany(where: Partial<Product> = {}): Promise<Product[]> {
      return ALL_PRODUCTS.filter((p) =>
        Object.entries(where).every(([k, v]) => (p as Record<string, unknown>)[k] === v),
      )
    },
  },
  cart: {
    async addItem(input: {
      tenantId: string
      userId: string
      productId: string
      qty: number
    }): Promise<{ ok: true }> {
      // INSERT INTO cart_items (tenant_id, user_id, product_id, qty) VALUES (...)
      return { ok: true }
    },
  },
}
