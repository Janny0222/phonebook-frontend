import api from '../../lib/api'

export const getContacts      = ()             => api.get('/contacts').then((r) => r.data.contacts)
export const getContactShares = (id)           => api.get(`/contacts/${id}/shares`).then((r) => r.data.shares)
export const createContact    = (formData)     =>
  api.post('/contacts', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data.contact)
export const updateContact    = (id, formData) =>
  api.put(`/contacts/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data.contact)
export const deleteContact    = (id)           => api.delete(`/contacts/${id}`).then((r) => r.data)
export const shareContact     = (id, data)     => api.post(`/contacts/${id}/share`, data).then((r) => r.data)
export const unshareContact   = (id, userId)   => api.delete(`/contacts/${id}/share/${userId}`).then((r) => r.data)
