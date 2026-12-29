import { apiRequest } from './client.js';

export const chatApi = {
  getRooms: () => apiRequest('/chat/rooms'),
  getMessages: (roomId) => apiRequest(`/chat/rooms/${roomId}/messages`),
  sendMessage: (roomId, content) =>
    apiRequest(`/chat/rooms/${roomId}/messages`, { method: 'POST', body: { content } })
};
