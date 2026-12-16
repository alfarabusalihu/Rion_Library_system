import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3005/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
};

// Books API
export const booksAPI = {
  getBooks: (params) => api.get("/books", { params }),
  getBookById: (id) => api.get(`/books/${id}`),
};

// Cart API
export const cartAPI = {
  getCart: () => api.get("/cart"),
  addToCart: (data) => api.post("/cart/items", data),
  updateCartItem: (itemIndex, data) => api.patch(`/cart/items/${itemIndex}`, data),
  removeCartItem: (itemIndex) => api.delete(`/cart/items/${itemIndex}`),
  mergeCart: (guestItems) => api.post("/cart/merge", { guestItems }),
  clearCart: () => api.delete("/cart"),
};

// Checkout API
export const checkoutAPI = {
  checkout: () => api.post("/checkout"),
};

// Orders API
export const ordersAPI = {
  getOrders: (params) => api.get("/orders", { params }),
  getOrderById: (id) => api.get(`/orders/${id}`),
};

// Image API
export const getImageUrl = (imageId) => {
  if (!imageId) return null;
  return `${API_URL}/images/${imageId}`;
};

export default api;
