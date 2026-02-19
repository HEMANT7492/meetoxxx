import axios from 'axios';
import { useNavigate } from 'react-router-dom';

/**
 * Set up axios interceptors for authentication
 * Automatically adds Authorization header to all requests
 * Handles token expiration and redirect to login
 */
export const setupAxiosInterceptors = (navigate) => {
  // Request interceptor - Add auth token to all requests
  axios.interceptors.request.use(
    (config) => {
      const authToken = localStorage.getItem('authToken');

      if (authToken) {
        config.headers.Authorization = `Bearer ${authToken}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor - Handle token expiration
  axios.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (error.response?.status === 401) {
        // Token expired or invalid
        console.log('🔐 Token expired, redirecting to login');
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        navigate('/login');
      }

      if (error.response?.status === 403) {
        console.log('❌ Access forbidden');
      }

      return Promise.reject(error);
    }
  );
};

export default axios;
