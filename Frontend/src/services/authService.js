import api from '../api/axiosConfig'

export const login = (data) => api.post('/auth/login', data)

export const register = (data) => api.post('/auth/register', data)

export const getUser = () => {
  const raw = localStorage.getItem('user')
  return raw ? JSON.parse(raw) : null
}

export const saveSession = (data) => {
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify({
    userId:      data.userId,
    userName:    data.userName,
    displayName: data.displayName,
    centerId:    data.centerId
  }))
}

export const clearSession = () => localStorage.clear()

export const isLoggedIn = () => !!localStorage.getItem('token')
