export interface ApiErrorBody {
  message?: string
  errors?: Record<string, string[]>
}

export class ApiError extends Error {
  status: number
  errors: Record<string, string[]>

  constructor(status: number, body: ApiErrorBody) {
    super(body.message ?? 'Ошибка запроса')
    this.status = status
    this.errors = body.errors ?? {}
  }

  firstError(): string {
    const first = Object.values(this.errors)[0]?.[0]
    return first ?? this.message
  }
}

function xsrfToken(): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

let csrfReady: Promise<void> | null = null

/** Laravel Sanctum: перед изменяющим запросом нужен CSRF-cookie. */
export function ensureCsrf(): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve()
  if (xsrfToken()) return Promise.resolve()
  if (!csrfReady) {
    csrfReady = fetch('/sanctum/csrf-cookie', {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    })
      .then(() => undefined)
      .finally(() => {
        csrfReady = null
      })
  }
  return csrfReady
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
  body?: unknown
  signal?: AbortSignal
}

/** Единая точка работы с API. Всегда относительный /api: dev проксируется Vite, prod обслуживает Nginx. */
export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const method = options.method ?? 'GET'
  if (method !== 'GET') await ensureCsrf()

  const headers: Record<string, string> = {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  }
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'
  const token = xsrfToken()
  if (token && method !== 'GET') headers['X-XSRF-TOKEN'] = token

  let response: Response
  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: 'include',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    })
  } catch (error) {
    if ((error as Error).name === 'AbortError') throw error
    throw new ApiError(0, { message: 'Нет соединения с сервером. Проверь интернет.' })
  }

  if (response.status === 204) return undefined as T

  const text = await response.text()
  let body: unknown = null
  if (text) {
    try {
      body = JSON.parse(text)
    } catch {
      body = { message: text.slice(0, 200) }
    }
  }

  if (!response.ok) {
    throw new ApiError(response.status, (body ?? {}) as ApiErrorBody)
  }

  return body as T
}
