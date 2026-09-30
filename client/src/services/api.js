import axios from 'axios';

const API = axios.create({ 
  baseURL: import.meta.env.VITE_API_URL || '/api', 
  headers: { 'Content-Type': 'application/json' } 
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('spotlight_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --- CLIENT-SIDE REQUEST CACHING ---
// Dramatically reduces network loads when navigating back/forth
const clientCache = new Map();

// Public
export const fetchAllServices = async () => {
  if (clientCache.has('all')) return clientCache.get('all');
  const res = await API.get('/services');
  clientCache.set('all', res);
  return res;
};

export const fetchServiceBySlug = async (slug) => {
  if (clientCache.has(slug)) return clientCache.get(slug);
  const res = await API.get(`/services/${slug}`);
  clientCache.set(slug, res);
  return res;
};

// Admin Auth
export const loginAdmin = (credentials) => API.post('/admin/login', credentials);
export const getAdminMe = () => API.get('/admin/me');
export const seedAdmin = (data) => API.post('/admin/seed', data);

// Admin Services
export const adminFetchAllServices = () => API.get('/services/admin/all');
export const adminFetchServiceById = (id) => API.get(`/services/admin/${id}`);
export const adminCreateService = (data) => API.post('/services/admin', data);
export const adminUpdateService = (id, data) => API.put(`/services/admin/${id}`, data);
export const adminDeleteService = (id) => API.delete(`/services/admin/${id}`);
export const adminSeedServices = () => API.post('/services/admin/seed');
export const adminUploadImage = (formData) =>
  API.post('/services/admin/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

// --- BLOG SERVICES ---
// Public
export const fetchAllBlogs = () => API.get('/blogs');
export const fetchBlogBySlug = (slug) => API.get(`/blogs/${slug}`);

// Admin
export const adminFetchAllBlogs = () => API.get('/blogs/admin/all');
export const adminCreateBlog = (data) => API.post('/blogs/admin', data);
export const adminUpdateBlog = (id, data) => API.put(`/blogs/admin/${id}`, data);
export const adminDeleteBlog = (id) => API.delete(`/blogs/admin/${id}`);

export default API;
