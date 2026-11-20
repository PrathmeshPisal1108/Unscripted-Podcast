import axios from 'axios';

// Base API URL uses Vite proxy (/api) or direct URL fallback
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Submit a sponsorship inquiry to MongoDB via backend
 * @param {Object} inquiryData
 */
export const submitInquiry = async (inquiryData) => {
  try {
    const response = await apiClient.post('/inquiries', inquiryData);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Failed to submit inquiry.');
    } else if (error.request) {
      throw new Error(
        'Server is not responding. Please check your backend connection or connect directly via WhatsApp.'
      );
    } else {
      throw new Error(error.message || 'An unexpected error occurred.');
    }
  }
};

/**
 * Check backend API and MongoDB health status
 */
export const checkApiHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    console.warn('[Health Check Warning]: Backend API unreachable');
    return { status: 'offline', error: error.message };
  }
};

export default apiClient;
