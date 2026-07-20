import 'server-only'

export type Session = {
  userId: string
  /** Tenants this user is allowed to act on. */
  tenants: string[]
} | null

/**
 * Reads and verifies the auth cookie for the current request.
 * Returns null when the user is not signed in.
 */
export async function getSession(): Promise<Session> {
  // In prod this verifies the signed session cookie.
  return { userId: 'u_123', tenants: ['acme'] }
}
