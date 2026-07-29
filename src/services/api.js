const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

export const tokenStorage = {
  getAccess: () => localStorage.getItem('scjc_access_token'),
  getRefresh: () => localStorage.getItem('scjc_refresh_token'),
  set: ({ accessToken, refreshToken }) => {
    localStorage.setItem('scjc_access_token', accessToken)
    localStorage.setItem('scjc_refresh_token', refreshToken)
  },
  clear: () => {
    localStorage.removeItem('scjc_access_token')
    localStorage.removeItem('scjc_refresh_token')
  },
}

let refreshPromise

async function parseResponse(response) {
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(payload.message || `API request failed: ${response.status}`)
    error.status = response.status
    error.fieldErrors = payload.fieldErrors || {}
    throw error
  }
  return payload.data
}

async function refreshAccessToken() {
  const refreshToken = tokenStorage.getRefresh()
  if (!refreshToken) throw new Error('SESSION_EXPIRED')
  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refreshToken }),
  })
  const tokens = await parseResponse(response)
  tokenStorage.set(tokens)
  return tokens.accessToken
}

export async function apiRequest(path, options = {}, retry = true) {
  const token = tokenStorage.getAccess()
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
  })
  if (response.status === 401 && retry && tokenStorage.getRefresh()) {
    try {
      refreshPromise ||= refreshAccessToken().finally(() => { refreshPromise = null })
      await refreshPromise
      return apiRequest(path, options, false)
    } catch {
      tokenStorage.clear()
      throw new Error('SESSION_EXPIRED')
    }
  }
  return parseResponse(response)
}

export const createResourceService = resource => ({
  list: params => apiRequest(`/${resource}?${new URLSearchParams(params || {})}`),
  get: id => apiRequest(`/${resource}/${id}`),
  create: data => apiRequest(`/${resource}`, { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => apiRequest(`/${resource}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
})

export const services = Object.fromEntries(
  ['students', 'attendance', 'marks', 'fees', 'admissions', 'faculty', 'notifications', 'analytics']
    .map(resource => [resource, createResourceService(resource)])
)

export const publicService = {
  programs: () => apiRequest('/public/programs'),
  home: () => apiRequest('/public/content/home'),
  submitAdmission: data => apiRequest('/public/admissions/enquiries', { method: 'POST', body: JSON.stringify(data) }),
}
