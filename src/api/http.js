// src/api/http.js
// Wrapper central para todas las peticiones a la API.
// Centraliza: URL base, header Authorization, parseo de JSON y manejo de errores.

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function getToken() {
  return localStorage.getItem('token');
}

/**
 * Realiza una petición HTTP contra el backend.
 * @param {string} path - ruta relativa, ej: '/api/users'
 * @param {object} options - { method, body, auth }
 */
export async function apiRequest(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (networkError) {
    // El backend no responde (caído, CORS, sin conexión, etc.)
    throw new ApiError('No se pudo conectar con el servidor. Verifica tu conexión.', 0, null);
  }

  // Sesión expirada o inválida: limpiar y avisar
  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Respuesta sin body (ej: 204 No Content)
    data = null;
  }

  if (!response.ok) {
    const message = data?.message || data?.error || 'Ocurrió un error inesperado.';
    throw new ApiError(message, response.status, data);
  }

  return data;
}

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export const http = {
  get: (path, opts) => apiRequest(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => apiRequest(path, { ...opts, method: 'POST', body }),
  put: (path, body, opts) => apiRequest(path, { ...opts, method: 'PUT', body }),
  patch: (path, body, opts) => apiRequest(path, { ...opts, method: 'PATCH', body }),
  delete: (path, opts) => apiRequest(path, { ...opts, method: 'DELETE' }),
};
