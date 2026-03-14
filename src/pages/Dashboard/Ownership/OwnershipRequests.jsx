import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ownershipService } from '../../../services/ownershipService';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';

const OwnershipRequests = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setIsLoading(true);
      const res = await ownershipService.getRequests();
      setRequests(res.data);
    } catch (err) {
      toast.error('Failed to load ownership requests');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING': return <Badge variant="warning">Pending</Badge>;
      case 'APPROVED': return <Badge variant="success">Approved</Badge>;
      case 'REJECTED': return <Badge variant="danger">Rejected</Badge>;
      case 'CANCELLED': return <Badge variant="gray">Cancelled</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ownership Requests</h1>
          <p className="text-sm text-gray-500 mt-1">Manage incoming transfers or track your outgoing claims.</p>
        </div>
        <Link to="/dashboard/ownership/claim">
          <Button variant="primary">Claim a Business</Button>
        </Link>
      </div>

      {requests.length === 0 ? (
        <EmptyState 
           title="No Requests"
           description="There are no pending, incoming, or outgoing ownership requests tied to your account."
           action={
             <Link to="/dashboard/ownership/claim">
               <Button className="mt-4">Submit a Claim</Button>
             </Link>
           }
        />
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {requests.map((req) => (
              <li key={req._id}>
                <Link to={`/dashboard/ownership/${req._id}`} className="block hover:bg-gray-50">
                  <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
                    <div className="flex-1 min-w-0 pr-4">
                      
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-blue-600 truncate">
                          {req.businessId?.name || 'Unknown Business'}
                        </p>
                        <div className="ml-2 flex-shrink-0 flex">
                          {getStatusBadge(req.status)}
                        </div>
                      </div>
                      
                      <div className="mt-2 text-sm text-gray-500 flex justify-between">
                        <div className="flex flex-col">
                           <span><strong>Type:</strong> {req.requestType.replace('_', ' ')}</span>
                           <span><strong>Requester:</strong> {req.requester?.email || 'Unknown'}</span>
                        </div>
                        <div className="text-right">
                           Created: {new Date(req.createdAt).toLocaleDateString()}
                        </div>
                      </div>

                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default OwnershipRequests;
