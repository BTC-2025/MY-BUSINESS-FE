import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { locationService } from '../../../services/locationService';
import Loader from '../../../components/common/Loader';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';
import EmptyState from '../../../components/common/EmptyState';

const GroupManagement = () => {
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupDesc, setNewGroupDesc] = useState('');

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      setIsLoading(true);
      const res = await locationService.getGroups();
      setGroups(res.data);
    } catch (err) {
      toast.error('Failed to load groups');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    if (!newGroupName.trim()) {
      toast.error('Group name is required');
      return;
    }
    try {
      setIsCreating(true);
      await locationService.createGroup({ name: newGroupName, description: newGroupDesc });
      toast.success('Group created successfully');
      setNewGroupName('');
      setNewGroupDesc('');
      fetchGroups();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create group');
    } finally {
      setIsCreating(false);
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Business Groups</h1>
          <p className="text-sm text-gray-500 mt-1">Organize your branches into logical regions or concepts.</p>
        </div>
      </div>

      <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6 mb-8">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Create New Group</h3>
        <form onSubmit={handleCreateGroup} className="space-y-4 sm:flex sm:items-start sm:space-y-0 sm:space-x-4">
          <div className="flex-1">
            <Input 
              placeholder="e.g. North East Region" 
              value={newGroupName} 
              onChange={(e) => setNewGroupName(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <Input 
              placeholder="Description (Optional)" 
              value={newGroupDesc} 
              onChange={(e) => setNewGroupDesc(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={isCreating}>
             {isCreating ? 'Creating...' : 'Create Group'}
          </Button>
        </form>
      </div>

      {groups.length === 0 ? (
        <EmptyState 
           title="No Groups Found"
           description="You haven't created any business groups yet."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(group => (
             <div key={group._id} className="bg-white overflow-hidden shadow rounded-lg px-4 py-5 sm:p-6 relative">
                 <h3 className="text-lg font-medium text-gray-900 truncate pr-8">{group.name}</h3>
                 <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                    {group.description || 'No description provided.'}
                 </p>
                 <div className="mt-4 text-xs text-gray-400">
                    Created {new Date(group.createdAt).toLocaleDateString()}
                 </div>
             </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GroupManagement;
