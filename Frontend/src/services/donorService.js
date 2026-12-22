import api from '../api/axiosConfig'

export const getAll    = ()              => api.get('/donor')
export const getById   = (id)            => api.get(`/donor/${id}`)
export const search    = (q)             => api.get(`/donor/search?q=${encodeURIComponent(q)}`)
export const add       = (data)          => api.post('/donor', data)
export const update    = (id, data)      => api.put(`/donor/${id}`, data)
export const remove    = (id)            => api.delete(`/donor/${id}`)
