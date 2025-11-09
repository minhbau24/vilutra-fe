import axios from 'axios';
import { BACKEND_API_URL, CROPPING_API_URL } from '../utils/constants';

// Backend API client (Java Spring Boot)
export const backendClient = axios.create({
    baseURL: BACKEND_API_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Cropping Service API client (FastAPI)
export const croppingClient = axios.create({
    baseURL: CROPPING_API_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for backend
backendClient.interceptors.request.use(
    (config) => {
        // Add auth token if needed
        // const token = localStorage.getItem('token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for backend
backendClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle errors globally
        if (error.response) {
            console.error('❌ Backend API Error:', {
                status: error.response.status,
                statusText: error.response.statusText,
                url: error.config?.url,
                method: error.config?.method?.toUpperCase(),
                data: error.response.data,
            });
        } else if (error.request) {
            console.error('❌ Network Error:', {
                message: error.message,
                url: error.config?.url,
            });
        } else {
            console.error('❌ Error:', error.message);
        }
        return Promise.reject(error);
    }
);

// Request interceptor for cropping service
croppingClient.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for cropping service
croppingClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response) {
            console.error('Cropping API Error:', error.response.data);
        } else if (error.request) {
            console.error('Network Error:', error.message);
        } else {
            console.error('Error:', error.message);
        }
        return Promise.reject(error);
    }
);

// Legacy export for backward compatibility
export const apiClient = backendClient;
export default backendClient;
