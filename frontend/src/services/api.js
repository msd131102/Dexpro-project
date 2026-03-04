import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' 
    ? 'https://your-backend-domain.com' 
    : 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Application API calls
export const applicationAPI = {
  // Submit application
  submitApplication: async (formData) => {
    try {
      const response = await api.post('/api/applications', formData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get all applications (admin)
  getAllApplications: async () => {
    try {
      const response = await api.get('/api/applications');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get application by ID (admin)
  getApplicationById: async (id) => {
    try {
      const response = await api.get(`/api/applications/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

export default api;
