// تهيئة axios للتواصل مع Strapi
import axios from 'axios';

const API_URL = 'http://localhost:1337/api';

const instance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// لا نضيف التوكن لطلبات التسجيل وتسجيل الدخول
instance.interceptors.request.use(
  (config) => {
    // استثناء المسارات التي لا تحتاج توكن
    const publicPaths = [
      '/auth/local/register',
      '/auth/local',
      '/auth/forgot-password',
      '/auth/reset-password'
    ];
    
    // إذا كان المسار عام، لا نضيف التوكن
    const isPublicPath = publicPaths.some(path => config.url.includes(path));
    
    if (!isPublicPath) {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// معالجة الأخطاء بشكل موحد
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    
    const errorMessage = error.response?.data?.error?.message || error.message || 'حدث خطأ غير متوقع';
    console.error('API Error:', errorMessage);
    
    return Promise.reject(error);
  }
);

export default instance;