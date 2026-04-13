import apiClient from '@/services/api/apiClient';

export const authService = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (payload) => apiClient.post('/auth/register', payload),
  logout: () => apiClient.post('/auth/logout'),
  refreshToken: (token) => apiClient.post('/auth/refresh', { token }),
  getProfile: () => apiClient.get('/auth/me'),
};
