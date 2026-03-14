import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { locationService } from '../../../services/locationService';
import Modal from '../../common/Modal';
import Button from '../../common/Button';
import Input from '../../common/Input';

const AssignManagerModal = ({ isOpen, onClose, location, onSuccess }) => {
  const [managerId, setManagerId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // In a real app we'd fetch a list of users/team-members and populate a <select>. 
  // For simplicity, we just accept a user ID here.
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!managerId.trim()) {
      toast.error('Please provide a Manager ID');
      return;
    }

    try {
      setIsSubmitting(true);
      await locationService.assignManager(location._id, managerId);
      toast.success('Manager assigned successfully');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to assign manager');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Assign Manager to ${location?.name}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-gray-500">
          Enter the User ID of the team member who should manage this specific branch.
        </p>
        <div>
          <label className="block text-sm font-medium text-gray-700">Manager User ID</label>
          <Input 
             value={managerId}
             onChange={(e) => setManagerId(e.target.value)}
             placeholder="e.g. 64ff2d2..."
          />
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Assign Manager'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AssignManagerModal;
