import axios from 'axios';


const API_BASE_URL = 'http://localhost:5000/api'; 

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API Functions
export const productsApi = {
  // Tüm ürünleri getir
  getAll: () => api.get('/products'),
  
  // ID'ye göre ürün getir
  getById: (id) => api.get(`/products/${id}`),
  
  // Yeni ürünleri getir
  getNew: () => api.get('/products/new'),
  
  // Kategoriye göre ürünleri getir
  getByCategory: (category) => api.get(`/products/category/${category}`),
  
  // Alt kategoriye göre ürünleri getir
  getBySubcategory: (category, subcategory) => 
    api.get(`/products/category/${category}/${subcategory}`),
};

// Error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message);
    if (error.code === 'ECONNABORTED') {
      console.error('Request timeout - Backend server may not be running');
    } else if (error.response?.status === 404) {
      console.error('API endpoint not found');
    } else if (!error.response) {
      console.error('Network error - Check backend server connection');
    }
    return Promise.reject(error);
  }
);

export default api;
