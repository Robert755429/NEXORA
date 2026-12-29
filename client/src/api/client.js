import { TOKEN_KEY } from '../config/constants.js';

const BASE_URL = '/api';

export async function apiRequest(endpoint, { method = 'GET', body, token } = {}) {
  const savedToken = token || localStorage.getItem(TOKEN_KEY);
  const headers = {
    'Content-Type': 'application/json'
  };

  if (savedToken) {
    headers.Authorization = `Bearer ${savedToken}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {})
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `Errore HTTP ${response.status}`);
  }

  return payload.data;
}
