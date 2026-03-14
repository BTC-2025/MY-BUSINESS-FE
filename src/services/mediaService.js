import api from './api';

export const mediaService = {
  getMedia: async (businessId, typeFilter = '') => {
    const url = typeFilter 
        ? `/media/${businessId}?mediaType=${typeFilter}` 
        : `/media/${businessId}`;
    const response = await api.get(url);
    return response.data;
  },
  
  uploadMedia: async (businessId, mediaType, file) => {
    const formData = new FormData();
    formData.append('mediaType', mediaType);
    formData.append('file', file);
    
    const response = await api.post(`/media/${businessId}`, formData, {
        headers: {
           'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
  },
  
  deleteMedia: async (id) => {
    const response = await api.delete(`/media/${id}`);
    return response.data;
  },

  setFeatured: async (id) => {
    const response = await api.patch(`/media/${id}/feature`);
    return response.data;
  },

  reorderMedia: async (businessId, orderedIds) => {
    const response = await api.patch(`/media/${businessId}/reorder`, { orderedIds });
    return response.data;
  },

  // ADMIN
  moderateMedia: async (id, status, adminNotes) => {
     const response = await api.patch(`/media/admin/${id}/moderate`, { status, adminNotes });
     return response.data;
  }
};
