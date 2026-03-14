import React, { useState, useEffect } from 'react';
import { teamService } from '../../../services/teamService';
import toast from 'react-hot-toast';
import Table from '../../../components/common/Table';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';
import Badge from '../../../components/common/Badge';
import EmptyState from '../../../components/common/EmptyState';
import Input from '../../../components/common/Input';
import InviteMemberModal from './InviteMemberModal';
import UpdateRoleModal from './UpdateRoleModal';

const TeamList = () => {
  const [memberships, setMemberships] = useState([]);
  const [invites, setInvites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [roleModalData, setRoleModalData] = useState(null); // stores { membershipId, currentRoleId }

  const fetchTeam = async () => {
    try {
      setIsLoading(true);
      const res = await teamService.getMembers();
      setMemberships(res.data.memberships);
      setInvites(res.data.pendingInvites);
    } catch (error) {
      toast.error('Failed to load team data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleRemoveMember = async (membershipId) => {
    if (!window.confirm("Are you sure you want to remove this member?")) return;
    try {
      await teamService.removeMember(membershipId);
      toast.success('Member removed');
      fetchTeam();
    } catch (error) {
       toast.error(error.response?.data?.error || 'Failed to remove member');
    }
  };

  const handleRevokeInvite = async (inviteId) => {
    if (!window.confirm("Revoke this invitation?")) return;
    try {
      await teamService.revokeInvite(inviteId);
      toast.success('Invite revoked');
      fetchTeam();
    } catch (error) {
       toast.error(error.response?.data?.error || 'Failed to revoke invite');
    }
  };

  // Filter logic
  const filteredMemberships = memberships.filter(m => 
    m.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.user?.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredInvites = invites.filter(i => 
    i.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Team Management</h1>
        <Button onClick={() => setIsInviteModalOpen(true)}>
          Invite New Member
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="mb-6">
          <Input 
             placeholder="Search members by name or email..." 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             className="max-w-md"
          />
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Active Members</h3>
          {filteredMemberships.length > 0 ? (
            <Table
              headers={['User', 'Role', 'Joined', 'Actions']}
              data={filteredMemberships}
              renderRow={(m, idx) => (
                <tr key={m._id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">{m.user.name}</span>
                      <span className="text-sm text-gray-500">{m.user.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="info">{m.role?.name}</Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(m.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 space-x-3">
                    <button 
                      onClick={() => setRoleModalData({ membershipId: m._id, currentRoleId: m.role._id })}
                      className="text-blue-600 hover:text-blue-900 font-medium text-sm"
                    >
                      Edit Role
                    </button>
                    <button 
                      onClick={() => handleRemoveMember(m._id)}
                      className="text-red-600 hover:text-red-900 font-medium text-sm"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              )}
            />
          ) : (
            <EmptyState 
              title="No members found" 
              description="Try adjusting your search query." 
            />
          )}
        </div>

        {/* Pending Invites Section */}
        {filteredInvites.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Pending Invitations</h3>
            <Table
              headers={['Email', 'Role to be assigned', 'Expires', 'Actions']}
              data={filteredInvites}
              renderRow={(i, idx) => (
                <tr key={i._id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{i.email}</td>
                  <td className="px-6 py-4">
                    <Badge variant="default">{i.role?.name}</Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(i.expiresAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleRevokeInvite(i._id)}
                      className="text-red-600 hover:text-red-900 font-medium text-sm"
                    >
                      Revoke
                    </button>
                  </td>
                </tr>
              )}
            />
          </div>
        )}
      </div>

      {/* Modals */}
      <InviteMemberModal 
        isOpen={isInviteModalOpen} 
        onClose={() => setIsInviteModalOpen(false)} 
        onSuccess={fetchTeam}
      />

      <UpdateRoleModal
        isOpen={!!roleModalData}
        onClose={() => setRoleModalData(null)}
        membershipData={roleModalData}
        onSuccess={fetchTeam}
      />
    </div>
  );
};

export default TeamList;
