import api from './api';

export const verificationService = {
  getMyRequests: async () => {
    const response = await api.get('/verification/my-requests');
    return response.data;
  },
  
  createRequest: async (payload) => {
    // payload: { businessId, method }
    const response = await api.post('/verification', payload);
    return response.data;
  },
  
  uploadDocument: async (payload) => {
    // payload: { verificationRequestId, documentType, fileUrl }
    const response = await api.post('/verification/documents', payload);
    return response.data;
  },
  
  // Method specifically built to demonstrate the frontend hitting a mocked auto-verification trigger
  verifyOTP: async (id) => {
    const response = await api.post(`/verification/${id}/verify-otp`);
    return response.data;
  },
  
  // ADMIN ROUTES
  getAdminReviewList: async (status = '') => {
    const url = status ? `/verification/admin?status=${status}` : '/verification/admin';
    const response = await api.get(url);
    return response.data;
  },
  
  resolveRequest: async (id, status, adminNotes, rejectionReason) => {
    const response = await api.patch(`/verification/admin/${id}/resolve`, {
      status, adminNotes, rejectionReason
    });
    return response.data;
  }
};
