import api from './api';

export const authService = {
  // Login
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data; // { status, token, data: { user } }
  },

  // Register
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Logout
  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  // Forgot Password
  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  // Reset Password
  resetPassword: async (token, password) => {
    const response = await api.patch(`/auth/reset-password/${token}`, { password });
    return response.data;
  },

  // Update Password
  updatePassword: async (currentPassword, newPassword) => {
    const response = await api.patch('/auth/update-password', { currentPassword, newPassword });
    return response.data;
  },

  // Get Current Profile
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Update Profile
  updateMe: async (userData) => {
    const response = await api.patch('/auth/update-me', userData);
    return response.data;
  }
};
