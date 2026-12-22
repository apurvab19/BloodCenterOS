import api from '../api/axiosConfig'

export const getStats        = () => api.get('/dashboard/stats')
export const getRecentDonors = () => api.get('/dashboard/recent-donors')
