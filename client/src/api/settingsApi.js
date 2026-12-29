import { apiRequest } from './client.js';

export const settingsApi = {
  update: (payload) => apiRequest('/settings', { method: 'PUT', body: payload })
};
