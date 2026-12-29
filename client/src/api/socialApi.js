import { apiRequest } from './client.js';

export const socialApi = {
  getPosts: (tag = 'Tutti') => apiRequest(`/social/posts?tag=${encodeURIComponent(tag)}`),
  createPost: (payload) => apiRequest('/social/posts', { method: 'POST', body: payload }),
  toggleLike: (postId) => apiRequest(`/social/posts/${postId}/like`, { method: 'POST' }),
  addComment: (postId, content) =>
    apiRequest(`/social/posts/${postId}/comments`, { method: 'POST', body: { content } }),
  toggleFollow: (userId) => apiRequest(`/social/follow/${userId}`, { method: 'POST' })
};
