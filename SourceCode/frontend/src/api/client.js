// Thin fetch wrapper used for every API call. It attaches the signed-in user's Firebase ID
// token so the backend can verify who's asking, but nothing sent here (prices, stock, roles)
// is trusted as-is - the backend always re-reads those from its own database.
import { auth } from '../firebase/firebase';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.message || 'Request failed');
    this.status = status;
    this.fieldErrors = body?.fieldErrors ?? null;
  }
}

async function request(path, { method = 'GET', body, auth: needsAuthToken = true } = {}) {
  const headers = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  // getIdToken() returns the current token, refreshing it first if it's close to expiring.
  if (needsAuthToken && auth.currentUser) {
    const token = await auth.currentUser.getIdToken();
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(response.status, data);
  }

  return data;
}

export const api = {
  get: (path) => request(path, { method: 'GET' }),
  post: (path, body) => request(path, { method: 'POST', body }),
  put: (path, body) => request(path, { method: 'PUT', body }),
  patch: (path, body) => request(path, { method: 'PATCH', body }),
};
