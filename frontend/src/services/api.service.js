import api from '../utils/api';

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
};

// Room API
export const roomAPI = {
  getRooms: (params) => api.get('/rooms', { params }),
  searchByLocation: (params) => api.get('/rooms/search', { params }),
  getRoomById: (id) => api.get(`/rooms/${id}`),
  createRoom: (data) => api.post('/rooms', data),
  updateRoom: (id, data) => api.put(`/rooms/${id}`, data),
  deleteRoom: (id) => api.delete(`/rooms/${id}`),
  updateAvailability: (id, availability) => api.patch(`/rooms/${id}/availability`, { availability }),
  getOwnerRooms: (params) => api.get('/rooms/owner/my-rooms', { params }),
  getFeaturedRooms: () => api.get('/rooms/featured'),
};

// Booking API
export const bookingAPI = {
  createBooking: (data) => api.post('/bookings', data),
  getMyBookings: (params) => api.get('/bookings/my-bookings', { params }),
  getBookingById: (id) => api.get(`/bookings/${id}`),
  updateStatus: (id, status) => api.put(`/bookings/${id}/status`, { status }),
  cancelBooking: (id) => api.put(`/bookings/${id}/cancel`),
  deleteBooking: (id) => api.delete(`/bookings/${id}`),
};

// Review API
export const reviewAPI = {
  createReview: (data) => api.post('/reviews', data),
  getRoomReviews: (roomId, params) => api.get(`/reviews/room/${roomId}`, { params }),
  getMyReviews: () => api.get('/reviews/my-reviews'),
  updateReview: (id, data) => api.put(`/reviews/${id}`, data),
  deleteReview: (id) => api.delete(`/reviews/${id}`),
  markHelpful: (id) => api.put(`/reviews/${id}/helpful`),
};

// User API
export const userAPI = {
  getFavorites: () => api.get('/users/favorites'),
  addToFavorites: (roomId) => api.post(`/users/favorites/${roomId}`),
  removeFromFavorites: (roomId) => api.delete(`/users/favorites/${roomId}`),
};

// Admin API
export const adminAPI = {
  getUsers: (params) => api.get('/admin/users', { params }),
  getUserById: (id) => api.get(`/admin/users/${id}`),
  updateUserStatus: (id, status) => api.put(`/admin/users/${id}/status`, { status }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getRooms: (params) => api.get('/admin/rooms', { params }),
  updateRoomStatus: (id, status) => api.put(`/admin/rooms/${id}/status`, { status }),
  deleteRoom: (id) => api.delete(`/admin/rooms/${id}`),
  getStats: () => api.get('/admin/stats'),
};

export default api;
