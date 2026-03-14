import api from './api';

export const serviceService = {
  getServices: async (businessId, filters = {}) => {
    let url = `/services/${businessId}`;
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.isActive !== undefined) params.append('isActive', filters.isActive);
    if (filters.isFeatured !== undefined) params.append('isFeatured', filters.isFeatured);
    
    const queryString = params.toString();
    if (queryString) {
        url += `?${queryString}`;
    }
    
    const response = await api.get(url);
    return response.data;
  },

  createService: async (data) => {
    const response = await api.post('/services', data);
    return response.data;
  },

  updateService: async (id, data) => {
    const response = await api.patch(`/services/${id}`, data);
    return response.data;
  },

  deleteService: async (id) => {
    const response = await api.delete(`/services/${id}`);
    return response.data;
  },

  toggleFlag: async (id, field) => {
    const response = await api.patch(`/services/${id}/toggle`, { field });
    return response.data;
  }
};
