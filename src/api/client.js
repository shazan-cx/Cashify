const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'API Error' }));
    throw new Error(error.message || `Status: ${response.status}`);
  }
  return response.json();
};

export const api = {
  products: {
    getAll: async (queryParams = '') => {
      const res = await fetch(`${BASE_URL}/products${queryParams}`);
      return handleResponse(res);
    },
    getFeatured: async () => {
      const res = await fetch(`${BASE_URL}/products/featured`);
      return handleResponse(res);
    },
    getById: async (id) => {
      const res = await fetch(`${BASE_URL}/products/${id}`);
      return handleResponse(res);
    }
  },
  orders: {
    create: async (orderData) => {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(orderData)
      });
      return handleResponse(res);
    }
  },
  auth: {
    login: async (credentials) => {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      return handleResponse(res);
    },
    register: async (data) => {
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(res);
    }
  },
  users: {
    getProfile: async () => {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BASE_URL}/users/profile`, {
        headers: { ...(token ? { 'Authorization': `Bearer ${token}` } : {}) }
      });
      return handleResponse(res);
    },
    updateProfile: async (data) => {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BASE_URL}/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(data)
      });
      return handleResponse(res);
    }
  }
};
