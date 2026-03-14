import api from './api';

export const teamService = {
  getMembers: async (businessId = null) => {
    let url = '/team';
    if (businessId) url += `?businessId=${businessId}`;
    const response = await api.get(url);
    return response.data; // { data: { memberships, pendingInvites } }
  },

  inviteMember: async (email, roleId, businessId = null) => {
    const payload = { email, roleId };
    if (businessId) payload.businessId = businessId;
    const response = await api.post('/team/invite', payload);
    return response.data;
  },

  acceptInvite: async (token, userData) => {
    const response = await api.post(`/team/accept-invite/${token}`, userData);
    return response.data;
  },

  updateMemberRole: async (membershipId, roleId) => {
    const response = await api.patch(`/team/member/${membershipId}`, { roleId });
    return response.data;
  },

  removeMember: async (membershipId) => {
    const response = await api.delete(`/team/member/${membershipId}`);
    return response.data;
  },

  revokeInvite: async (inviteId) => {
    const response = await api.delete(`/team/invite/${inviteId}`);
    return response.data;
  }
};
