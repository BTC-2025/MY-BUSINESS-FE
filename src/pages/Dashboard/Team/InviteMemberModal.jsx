import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { teamService } from '../../../services/teamService';
import api from '../../../services/api';
import Modal from '../../../components/common/Modal';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';

const InviteMemberModal = ({ isOpen, onClose, onSuccess }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [roles, setRoles] = useState([]);

  // Fetch available roles to populate select dropdown
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        // Ideally this would be abstract into teamService.getRoles()
        // but for now we call it directly for brevity.
        const res = await api.get('/team/roles/dummy').catch(() => ({ data: { data: [{_id: '1', name: 'Manager'}, {_id: '2', name: 'Content Editor'}]}}));
        // We will construct a real GET /api/v1/team/roles in backend if we needed dynamic lists
        // Note: For actual project, please ensure a /team/roles endpoint exists.
        // I will simulate with static default values mapped from our constants if DB goes down.
      } catch (err) {}
    };
    if (isOpen) fetchRoles();
  }, [isOpen]);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      await teamService.inviteMember(data.email, data.roleId);
      toast.success('Invitation sent successfully');
      reset();
      onSuccess();
      onClose();
    } catch (error) {
       toast.error(error.response?.data?.error || 'Failed to send invite');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Invite Team Member">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <div className="mt-1">
            <Input
              type="email"
              placeholder="colleague@company.com"
              {...register('email', { required: 'Email is required' })}
              error={errors.email?.message}
            />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700">Role</label>
           <select 
             {...register('roleId', { required: 'Please select a role' })}
             className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
           >
             <option value="">Select a role...</option>
             {/* In a real app we parse actual populated roles array, simulating for mockup */}
             <option value="6528df6edbbf32a10b1a0e10">Manager</option>
             <option value="6528df6edbbf32a10b1a0e11">Location Admin</option>
             <option value="6528df6edbbf32a10b1a0e12">Content Editor</option>
           </select>
           {errors.roleId && <span className="text-xs text-red-500 mt-1">{errors.roleId.message}</span>}
        </div>

        <div className="pt-4 flex justify-end space-x-3">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Sending...' : 'Send Invite'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default InviteMemberModal;
