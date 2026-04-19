/**
 * Django REST API client (JWT).
 * Default base: `/api` — Vite dev server proxies to http://127.0.0.1:8000 (see vite.config.ts).
 * Override: `VITE_API_URL=http://127.0.0.1:8000/api` if you open the frontend without Vite proxy.
 */

const ACCESS_KEY = 'api_access_token'
const REFRESH_KEY = 'api_refresh_token'

export function getApiBase(): string {
  const raw = import.meta.env.VITE_API_URL?.trim()
  if (raw) return raw.replace(/\/$/, '')
  return '/api'
}

function joinUrl(path: string): string {
  const base = getApiBase()
  const p = path.startsWith('/') ? path : `/${path}`
  if (base.startsWith('http')) return `${base}${p}`
  return `${base}${p}`
}

export function getAccessToken(): string | null {
  return localStorage.getItem(ACCESS_KEY)
}

export function setTokens(access: string, refresh: string) {
  localStorage.setItem(ACCESS_KEY, access)
  localStorage.setItem(REFRESH_KEY, refresh)
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY)
  localStorage.removeItem(REFRESH_KEY)
}

async function refreshAccessToken(): Promise<boolean> {
  const refresh = localStorage.getItem(REFRESH_KEY)
  if (!refresh) return false
  const res = await fetch(joinUrl('/auth/token/refresh/'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  })
  if (!res.ok) {
    clearTokens()
    return false
  }
  const data = (await res.json()) as { access: string }
  localStorage.setItem(ACCESS_KEY, data.access)
  return true
}

export async function apiLogin(username: string, password: string) {
  const res = await fetch(joinUrl('/auth/token/'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  const text = await res.text()
  if (!res.ok) throw new Error(text || res.statusText)
  const data = JSON.parse(text) as { access: string; refresh: string }
  setTokens(data.access, data.refresh)
  return data
}

export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const url = joinUrl(path)
  const headers = new Headers(init.headers)
  const isForm = init.body instanceof FormData
  if (!isForm && init.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  const access = localStorage.getItem(ACCESS_KEY)
  if (access) headers.set('Authorization', `Bearer ${access}`)

  let res = await fetch(url, { ...init, headers })

  if (res.status === 401 && access) {
    const refreshed = await refreshAccessToken()
    if (refreshed) {
      headers.set('Authorization', `Bearer ${localStorage.getItem(ACCESS_KEY)}`)
      res = await fetch(url, { ...init, headers })
    }
  }

  return res
}

export async function apiJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await apiFetch(path, init)
  const text = await res.text()
  if (!res.ok) {
    let detail = text
    try {
      const j = JSON.parse(text) as { detail?: string }
      if (typeof j.detail === 'string') detail = j.detail
    } catch {
      /* keep raw */
    }
    throw new Error(detail || res.statusText)
  }
  if (!text) return undefined as T
  return JSON.parse(text) as T
}
