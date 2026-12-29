import { apiRequest } from './client.js';

export const adminApi = {
  getOverview: () => apiRequest('/admin/overview'),
  toggleBanUser: (userId) => apiRequest(`/admin/users/${userId}/ban`, { method: 'PATCH' }),
  deletePost: (postId) => apiRequest(`/admin/posts/${postId}`, { method: 'DELETE' })
};
