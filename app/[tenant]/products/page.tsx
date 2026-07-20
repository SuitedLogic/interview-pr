import { ProductGrid } from './product-grid'

// Storefront product listing for the current tenant.
export default async function ProductsPage({
  params,
}: {
  params: { tenant: string }
}) {
  const { tenant } = params

  // Load this tenant's catalog from the internal catalog service.
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_CATALOG_URL}/products?tenant=${tenant}`,
    { cache: 'force-cache' },
  )
  const products = await res.json()

  return (
    <main>
      <h1>Shop</h1>
      <ProductGrid products={products} tenant={tenant} />
    </main>
  )
}
