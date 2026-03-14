import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { teamService } from '../../../services/teamService';
import Modal from '../../../components/common/Modal';
import Button from '../../../components/common/Button';

const UpdateRoleModal = ({ isOpen, onClose, membershipData, onSuccess }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      await teamService.updateMemberRole(membershipData.membershipId, data.roleId);
      toast.success('Member role updated');
      onSuccess();
      onClose();
    } catch (error) {
       toast.error(error.response?.data?.error || 'Failed to update role');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Update Member Role">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
           <label className="block text-sm font-medium text-gray-700">Select New Role</label>
           <select 
             defaultValue={membershipData?.currentRoleId}
             {...register('roleId', { required: 'Please select a role' })}
             className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
           >
             {/* Stubbed values. Real approach queries backend GET /api/v1/team/roles */}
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
            {isLoading ? 'Updating...' : 'Update Role'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateRoleModal;
