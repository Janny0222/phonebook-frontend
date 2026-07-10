import api from '../../lib/api'

export const signup         = (data)        => api.post('/auth/signup', data).then((r) => r.data)
export const login          = (data)        => api.post('/auth/login', data).then((r) => r.data)
export const forgotPassword = (data)        => api.post('/auth/forgot-password', data).then((r) => r.data)
export const resetPassword  = (token, data) => api.post(`/auth/reset-password/${token}`, data).then((r) => r.data)
