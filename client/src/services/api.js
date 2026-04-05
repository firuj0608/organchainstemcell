import axios from 'axios'

const api = axios.create({ baseURL: '/api', timeout: 10000 })

// Attach JWT to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api

// Named helpers
export const authAPI = {
  login:  (creds)   => api.post('/auth/login', creds),
  me:     ()        => api.get('/auth/me'),
  logout: ()        => api.post('/auth/logout'),
}

export const statsAPI     = { get: ()             => api.get('/stats') }
export const donorsAPI    = { getAll: (p) => api.get('/donors', { params: p }), create: (d) => api.post('/donors', d) }
export const recipientsAPI = { getAll: (p) => api.get('/recipients', { params: p }), create: (d) => api.post('/recipients', d) }
export const matchingAPI  = { forRecipient: (id) => api.get(`/matching/recipients/${id}`), confirm: (d) => api.post('/matching/confirm', d), history: () => api.get('/matching') }
export const stemcellsAPI = { getAll: (p) => api.get('/stemcells', { params: p }), create: (d) => api.post('/stemcells', d) }
export const organsAPI    = { getAll: (p) => api.get('/organs', { params: p }), create: (d) => api.post('/organs', d), allocate: (id, d) => api.post(`/organs/${id}/allocate`, d) }
export const shipmentsAPI = { getAll: (p) => api.get('/shipments', { params: p }), create: (d) => api.post('/shipments', d), advance: (id) => api.put(`/shipments/${id}/advance`, {}) }
export const blockchainAPI = { getChain: (p) => api.get('/blockchain', { params: p }), mine: (d) => api.post('/blockchain/mine', { data: d }), validate: () => api.get('/blockchain/validate') }
