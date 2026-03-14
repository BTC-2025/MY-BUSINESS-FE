import api from './api';

export const businessService = {
  getMyBusinesses: async () => {
    const response = await api.get('/businesses/user/my');
    return response.data; // { data: [Business] }
  },

  getBusinessById: async (id) => {
    const response = await api.get(`/businesses/${id}`);
    return response.data;
  },

  createBusiness: async (payload) => {
    const response = await api.post('/businesses', payload);
    return response.data;
  },

  updateBusiness: async (id, payload) => {
    const response = await api.patch(`/businesses/${id}`, payload);
    return response.data;
  },

  deleteBusiness: async (id) => {
    const response = await api.delete(`/businesses/${id}`);
    return response.data;
  }
};
