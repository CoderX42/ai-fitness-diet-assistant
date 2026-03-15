import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { message } from 'antd';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

// 创建axios实例
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          message.error('登录已过期，请重新登录');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;
        case 403:
          message.error('权限不足');
          break;
        case 404:
          message.error(data?.message || '请求的资源不存在');
          break;
        case 422:
          message.error(data?.message || '请求参数错误');
          break;
        case 500:
          message.error('服务器错误，请稍后重试');
          break;
        default:
          message.error(data?.message || '请求失败');
      }
    } else {
      message.error('网络错误，请检查网络连接');
    }
    
    return Promise.reject(error);
  }
);

// 用户相关API
export const userApi = {
  login: (email: string, password: string) =>
    api.post('/users/login', { email, password }),
  
  register: (data: { email: string; password: string; nickname: string; phone?: string }) =>
    api.post('/users/register', data),
  
  getCurrentUser: () =>
    api.get('/users/me'),
  
  updateProfile: (data: any) =>
    api.put('/users/profile', data),
  
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.put('/users/password', data),
  
  getUsers: (params?: { page?: number; limit?: number }) =>
    api.get('/users', { params }),
  
  getUserById: (id: string) =>
    api.get(`/users/${id}`),
  
  updateUserStatus: (id: string, isActive: boolean) =>
    api.put(`/users/${id}/status`, { isActive }),
};

// 身体数据相关API
export const bodyDataApi = {
  create: (data: any) =>
    api.post('/body-data', data),
  
  getList: (params?: { page?: number; limit?: number; startDate?: string; endDate?: string }) =>
    api.get('/body-data', { params }),
  
  getLatest: () =>
    api.get('/body-data/latest'),
  
  getStats: (params?: { days?: number }) =>
    api.get('/body-data/stats', { params }),
  
  getById: (id: string) =>
    api.get(`/body-data/${id}`),
  
  update: (id: string, data: any) =>
    api.put(`/body-data/${id}`, data),
  
  delete: (id: string) =>
    api.delete(`/body-data/${id}`),
};

// AI相关API
export const aiApi = {
  analyzeBody: () =>
    api.post('/ai/analyze-body'),
  
  generateMealPlan: (data: any) =>
    api.post('/ai/generate-meal-plan', data),
  
  generateWorkoutPlan: (data: any) =>
    api.post('/ai/generate-workout-plan', data),
  
  generateRecipeTutorial: (data: { recipeName: string; ingredients: string[] }) =>
    api.post('/ai/generate-recipe-tutorial', data),
  
  applyMealPlan: (analysisId: string) =>
    api.post(`/ai/apply-meal-plan/${analysisId}`),
  
  getHistory: (params?: { page?: number; limit?: number; type?: string }) =>
    api.get('/ai/history', { params }),
};

export default api;
