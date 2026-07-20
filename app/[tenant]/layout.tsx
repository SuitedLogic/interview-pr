import type { ReactNode } from 'react'

/**
 * Storefront shell for a single tenant.
 */
export default function TenantLayout({ children }: { children: ReactNode }) {
  return <section className="storefront">{children}</section>
}
