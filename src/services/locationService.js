import api from './api';

export const locationService = {
  // GROUPS
  createGroup: async (data) => {
    const response = await api.post('/locations/groups', data);
    return response.data;
  },
  getGroups: async () => {
    const response = await api.get('/locations/groups');
    return response.data;
  },
  
  // LOCATIONS
  createLocation: async (data) => {
    const response = await api.post('/locations', data);
    return response.data;
  },
  getLocations: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const url = params ? `/locations?${params}` : '/locations';
    const response = await api.get(url);
    return response.data;
  },
  updateLocation: async (id, data) => {
    const response = await api.patch(`/locations/${id}`, data);
    return response.data;
  },
  deleteLocation: async (id) => {
    const response = await api.delete(`/locations/${id}`);
    return response.data;
  },

  // ADVANCED
  assignManager: async (id, managerId) => {
    const response = await api.post(`/locations/${id}/assign-manager`, { managerId });
    return response.data;
  },
  bulkUpdate: async (locationIds, updateData) => {
    const response = await api.post('/locations/bulk-update', {
      locationIds,
      updateData
    });
    return response.data;
  }
};
