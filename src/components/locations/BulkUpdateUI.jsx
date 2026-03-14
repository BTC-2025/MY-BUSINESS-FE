import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { locationService } from '../../../services/locationService';
import Modal from '../../common/Modal';
import Button from '../../common/Button';

const BulkUpdateUI = ({ isOpen, onClose, selectedLocationIds, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!status) {
       toast.error('Please select an action to apply');
       return;
    }

    try {
      setIsSubmitting(true);
      const updateData = { status };
      
      await locationService.bulkUpdate(selectedLocationIds, updateData);
      
      toast.success(`Successfully updated ${selectedLocationIds.length} locations`);
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to perform bulk update');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Bulk Update (${selectedLocationIds.length} branches)`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm text-gray-500">
          Apply a sweeping change to all strictly selected branches at once.
        </p>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Global Status Override</label>
          <select
             className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
             value={status}
             onChange={(e) => setStatus(e.target.value)}
          >
             <option value="">-- Select Status --</option>
             <option value="ACTIVE">Mark Active</option>
             <option value="CLOSED_TEMPORARILY">Mark Closed Temporarily</option>
             <option value="CLOSED_PERMANENTLY">Mark Closed Permanently</option>
          </select>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting || selectedLocationIds.length === 0}>
            {isSubmitting ? 'Updating...' : 'Apply to Selected'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default BulkUpdateUI;
