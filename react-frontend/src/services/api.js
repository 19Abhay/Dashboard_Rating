const API_BASE_URL = 'http://localhost:5000/api';

const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

export const authAPI = {
  signup: (userData) => apiRequest('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  logout: () => apiRequest('/auth/logout', {
    method: 'POST',
  }),
  changePassword: (passwords) => apiRequest('/auth/change-password', {
    method: 'PUT',
    body: JSON.stringify(passwords),
  }),
};

export const userAPI = {
  getStores: (search) => apiRequest(`/user/stores?search=${search || ''}`),
  rateStore: (ratingData) => apiRequest('/user/rate', {
    method: 'POST',
    body: JSON.stringify(ratingData),
  }),
  createStore: (storeData) => apiRequest('/user/stores', {
    method: 'POST',
    body: JSON.stringify(storeData),
  }),
};

export const adminAPI = {
  getStats: () => apiRequest('/admin/stats'),
  getUsers: () => apiRequest('/admin/users'),
  addUser: (userData) => apiRequest('/admin/users', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  createUser: (userData) => apiRequest('/admin/users', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  deleteUser: (id) => apiRequest(`/admin/users/${id}`, {
    method: 'DELETE',
  }),
  getStores: () => apiRequest('/admin/stores'),
  createStore: (storeData) => apiRequest('/admin/stores', {
    method: 'POST',
    body: JSON.stringify(storeData),
  }),
  deleteStore: (id) => apiRequest(`/admin/stores/${id}`, {
    method: 'DELETE',
  }),
  getRatings: () => apiRequest('/admin/ratings'),
};

export const ownerAPI = {
  getMyStores: () => apiRequest('/owner/stores'),
  getMyStoreRatings: () => apiRequest('/owner/store-ratings'),
};
