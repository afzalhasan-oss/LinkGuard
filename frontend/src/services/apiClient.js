import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const apiClient = {
  async analyzeLink(url) {
    try {
      const response = await axios.post(`${API_BASE_URL}/analyze-link`, { url });
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data.error || 'Server error');
      } else if (error.request) {
        throw new Error('Network error - please check your connection');
      } else {
        throw new Error('Request failed');
      }
    }
  }
};

export default apiClient;