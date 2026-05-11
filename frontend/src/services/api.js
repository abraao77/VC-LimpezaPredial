import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para adicionar token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (email, password) => api.post('/auth/login', { email, password }),
  verify: () => api.get('/auth/verify')
};

// Scales
export const scaleService = {
  create: (data) => api.post('/scale', data),
  getCurrent: () => api.get('/scale/current'),
  list: (params) => api.get('/scale/list', { params }),
  getNext: () => api.get('/scale/next'),
  update: (id, data) => api.put(`/scale/${id}`, data),
  delete: (id) => api.delete(`/scale/${id}`)
};

// Cleaning Records
export const cleaningRecordService = {
  create: (data) => api.post('/cleaning-records', data),
  uploadPhotos: (id, photos) => {
    const formData = new FormData();
    photos.forEach(photo => formData.append('photos', photo));
    return api.post(`/cleaning-records/${id}/photos`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  confirm: (id, data) => api.post(`/cleaning-records/${id}/confirm`, data),
  list: (params) => api.get('/cleaning-records', { params }),
  get: (id) => api.get(`/cleaning-records/${id}`),
  approve: (id, data) => api.put(`/cleaning-records/${id}/approve`, data),
  reject: (id, data) => api.put(`/cleaning-records/${id}/reject`, data)
};

// Dashboard
export const dashboardService = {
  getData: () => api.get('/dashboard'),
  getWeeklyChart: () => api.get('/dashboard/charts/weekly'),
  getMonthlyChart: (params) => api.get('/dashboard/charts/monthly', { params }),
  getLateResidents: () => api.get('/dashboard/late-residents')
};

// Residents
export const residentService = {
  list: () => api.get('/residents'),
  get: (id) => api.get(`/residents/${id}`)
};

// Admin
export const adminService = {
  listResidents: (params) => api.get('/admin/residents/list', { params }),
  promoteToAdmin: (id) => api.put(`/admin/residents/${id}/promote`),
  deactivateResident: (id) => api.put(`/admin/residents/${id}/deactivate`),
  activateResident: (id) => api.put(`/admin/residents/${id}/activate`),
  deleteRecord: (id) => api.delete(`/admin/records/${id}`),
  reassignScale: (scaleId, newResident) => api.put(`/admin/scales/${scaleId}/reassign`, { newResident }),
  getGeneralReport: (params) => api.get('/admin/reports/general', { params })
};

export default api;
