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

export async function apiRequest(path, options = {}) {
  const token = tokenStorage.getAccess()
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
  })
  if (response.status === 401) {
    // Future integration: exchange the refresh token, retry once, or emit logout.
    throw new Error('SESSION_EXPIRED')
  }
  if (!response.ok) throw new Error(`API request failed: ${response.status}`)
  return response.json()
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
