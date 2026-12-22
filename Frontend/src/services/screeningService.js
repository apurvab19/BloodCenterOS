import api from '../api/axiosConfig'

export const getAll    = ()              => api.get('/screening')
export const getById   = (id)            => api.get(`/screening/${id}`)
export const search    = (q)             => api.get(`/screening/search?q=${encodeURIComponent(q)}`)
export const add       = (data)          => api.post('/screening', data)
export const update    = (id, data)      => api.put(`/screening/${id}`, data)
export const remove    = (id)            => api.delete(`/screening/${id}`)
