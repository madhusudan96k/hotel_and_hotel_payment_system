import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT } from '../config/api';

// Shared HTTP client used by every API request in the application.
const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: API_TIMEOUT,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('vrundavan_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    let userMessage = 'Something went wrong. Please try again.';

    if (!error.response) {
      userMessage = error.code === 'ECONNABORTED'
        ? 'The request timed out. Please try again.'
        : 'Unable to connect to the server. Please check your internet connection.';
    } else if (error.response.status >= 500) {
      userMessage = 'The server is temporarily unavailable. Please try again later.';
    } else if (error.response.data?.message) {
      userMessage = error.response.data.message;
    }

    // Components can show this normalized message without duplicating HTTP logic.
    error.userMessage = userMessage;

    if (error.response?.status === 401) {
      localStorage.removeItem('vrundavan_token');
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
export { API_BASE_URL };
