const SESSION_KEY = 'nova-admin-session-v1'

export type AdminRole = 'owner' | 'manager'

export type AdminSession = {
  username: string
  role: AdminRole
  at: number
}

function envUsername(): string {
  return import.meta.env.VITE_ADMIN_USERNAME ?? 'admin'
}

function envPassword(): string {
  return import.meta.env.VITE_ADMIN_PASSWORD ?? 'admin123'
}

export function loginAdmin(username: string, password: string): boolean {
  const u = envUsername()
  const p = envPassword()
  if (username.trim() === u && password === p) {
    const session: AdminSession = {
      username: u,
      role: 'owner',
      at: Date.now(),
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return true
  }
  return false
}

export function logoutAdmin(): void {
  sessionStorage.removeItem(SESSION_KEY)
}

export function getAdminSession(): AdminSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return null
    const o = parsed as Record<string, unknown>
    if (typeof o.username !== 'string' || typeof o.at !== 'number') return null
    const role: AdminRole = o.role === 'manager' ? 'manager' : 'owner'
    return { username: o.username, role, at: o.at }
  } catch {
    return null
  }
}

export function isAdminAuthenticated(): boolean {
  return getAdminSession() !== null
}
