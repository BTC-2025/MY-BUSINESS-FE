import api from './api';

export const ownershipService = {
  createRequest: async (payload) => {
    const response = await api.post('/ownership', payload);
    return response.data;
  },
  getRequests: async (status = '') => {
    const url = status ? `/ownership?status=${status}` : '/ownership';
    const response = await api.get(url);
    return response.data; // { data: [OwnershipRequest] }
  },
  getRequestById: async (id) => {
    const response = await api.get(`/ownership/${id}`);
    return response.data;
  },
  resolveRequest: async (id, status, adminNotes = '') => {
    const response = await api.patch(`/ownership/${id}/resolve`, { status, adminNotes });
    return response.data;
  }
};
