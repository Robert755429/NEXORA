import { apiRequest } from './client.js';

export const dashboardApi = {
  getOverview: () => apiRequest('/dashboard')
};
