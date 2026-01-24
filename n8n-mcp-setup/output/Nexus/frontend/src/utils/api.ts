import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add authentication tokens here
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

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      // Handle different error statuses
      switch (error.response.status) {
        case 401:
          // Handle unauthorized
          break;
        case 404:
          // Handle not found
          break;
        case 500:
          // Handle server error
          break;
        default:
          break;
      }
    }
    
    return Promise.reject(error.response?.data || error.message);
  }
);

export const fetchExamples = async () => {
  try {
    const response = await api.get('/examples');
    return response.data;
  } catch (error) {
    console.error('Error fetching examples:', error);
    throw error;
  }
};

export const createExample = async (data: any) => {
  try {
    const response = await api.post('/examples', data);
    return response.data;
  } catch (error) {
    console.error('Error creating example:', error);
    throw error;
  }
};

export const updateExample = async (id: string, data: any) => {
  try {
    const response = await api.put(`/examples/${id}`, data);
    return response.data;
  } catch (error) {
    console.error('Error updating example:', error);
    throw error;
  }
};

export const deleteExample = async (id: string) => {
  try {
    const response = await api.delete(`/examples/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting example:', error);
    throw error;
  }
};

export default api;