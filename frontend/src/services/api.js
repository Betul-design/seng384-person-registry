const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw data || { error: 'REQUEST_FAILED' };
  }

  return data;
}

export const peopleApi = {
  getAll: () => request('/people'),
  create: (payload) => request('/people', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/people/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/people/${id}`, { method: 'DELETE' }),
  health: () => request('/health'),
};
