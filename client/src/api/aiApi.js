import { apiRequest } from './client.js';

export const aiApi = {
  getHistory: () => apiRequest('/ai/history'),
  ask: (prompt) => apiRequest('/ai/ask', { method: 'POST', body: { prompt } }),
  deleteHistory: (id) => apiRequest(`/ai/history/${id}`, { method: 'DELETE' })
};
