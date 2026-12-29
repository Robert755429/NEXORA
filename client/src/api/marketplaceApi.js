import { apiRequest } from './client.js';

export const marketplaceApi = {
  getProducts: ({ search = '', category = 'Tutti' } = {}) =>
    apiRequest(`/marketplace/products?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`),
  getById: (id) => apiRequest(`/marketplace/products/${id}`),
  toggleFavorite: (id) => apiRequest(`/marketplace/products/${id}/favorite`, { method: 'POST' })
};
