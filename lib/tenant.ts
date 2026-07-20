import 'server-only'
import { headers } from 'next/headers'

/**
 * Resolves the active tenant for the current request from the request host,
 * e.g. `acme.shop.example.com` -> "acme".
 */
export async function getCurrentTenant(): Promise<string> {
  const h = await headers()
  const host = h.get('host') ?? ''
  return host.split('.')[0]
}
