import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ownershipService } from '../../../services/ownershipService';
import Loader from '../../../components/common/Loader';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import useAuthStore from '../../../store/authStore';

const RequestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [request, setRequest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isResolving, setIsResolving] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    fetchDetail();
    // eslint-disable-next-line
  }, [id]);

  const fetchDetail = async () => {
    try {
      const res = await ownershipService.getRequestById(id);
      setRequest(res.data);
    } catch (error) {
       toast.error('Failed to load request or you are unauthorized.');
       navigate('/dashboard/ownership');
    } finally {
       setIsLoading(false);
    }
  };

  const handleResolve = async (status) => {
    if(!window.confirm(`Are you sure you want to ${status} this request?`)) return;
    try {
      setIsResolving(true);
      await ownershipService.resolveRequest(id, status, adminNotes);
      toast.success(`Request ${status} successfully!`);
      // Re-fetch to see updated statuses and resolvedBy tags
      fetchDetail();
    } catch (error) {
       toast.error(error.response?.data?.error || `Failed to ${status} request`);
    } finally {
      setIsResolving(false);
    }
  };

  if (isLoading || !request) return <Loader />;

  // Permission logic: Can only resolve if you're the current owner or super admin (For MVP we rely on backend throwing 403 if they try and fail, but let's hide buttons if clearly not targeting them)
  const isCurrentOwner = request.currentOwner?._id === user?.id;
  // Let's assume user.role === 'Super Admin' or similar available in real environment. 
  // We'll show the box for the currentOwner actively.
  const canResolve = isCurrentOwner && request.status === 'PENDING';

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          Request Details
          <Badge variant={
             request.status === 'APPROVED' ? 'success' :
             request.status === 'REJECTED' ? 'danger' :
             request.status === 'PENDING' ? 'warning' : 'gray'
          }>{request.status}</Badge>
        </h1>
        <Button variant="outline" onClick={() => navigate('/dashboard/ownership')}>Back to List</Button>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            {request.requestType.replace('_', ' ')} Application
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Submitted on {new Date(request.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200">
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Target Business</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                <Link to={`/dashboard/businesses/${request.businessId?._id}`} className="text-blue-600 hover:underline font-medium">
                  {request.businessId?.name}
                </Link>
                <div className="text-gray-500 text-xs mt-1">ID: {request.businessId?._id}</div>
              </dd>
            </div>
            
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Requester</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                 {request.requester?.firstName} {request.requester?.lastName} ({request.requester?.email})
              </dd>
            </div>

            {request.currentOwner && (
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500">Current Owner</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                   {request.currentOwner?.firstName} {request.currentOwner?.lastName} ({request.currentOwner?.email})
                </dd>
              </div>
            )}

            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Supporting Documents</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {request.documents && request.documents.length > 0 ? (
                  <ul className="border border-gray-200 rounded-md divide-y divide-gray-200">
                    {request.documents.map((doc, idx) => (
                      <li key={idx} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                        <div className="w-0 flex-1 flex items-center">
                          <span className="ml-2 flex-1 w-0 truncate">Document_Reference_{idx+1}.link</span>
                        </div>
                        <div className="ml-4 flex-shrink-0">
                          <a href={doc} target="_blank" rel="noreferrer" className="font-medium text-blue-600 hover:text-blue-500">
                            Open
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-gray-500">No documents provided</span>
                )}
              </dd>
            </div>

            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Requester Notes</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 whitespace-pre-wrap">
                {request.notes || <span className="text-gray-400 italic">None provided</span>}
              </dd>
            </div>
            
            {request.status !== 'PENDING' && (
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 bg-gray-50">
                 <dt className="text-sm font-medium text-gray-500">Resolution Status</dt>
                 <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    Resolved by {request.resolvedBy?.email || 'System'} on {new Date(request.resolvedAt).toLocaleString()}
                    {request.adminNotes && (
                       <div className="mt-2 p-3 bg-white border rounded text-xs">
                         <strong className="block mb-1">Moderator Notes:</strong>
                         {request.adminNotes}
                       </div>
                    )}
                 </dd>
              </div>
            )}

          </dl>
        </div>
      </div>

      {/* Moderation Controls Pane */}
      {canResolve && (
         <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mt-6">
            <h3 className="text-lg font-medium text-yellow-800 mb-2">Resolve Request</h3>
            <p className="text-sm text-yellow-700 mb-4">
              As the current owner, you have the authority to process this claim. Approving a TRANSFER claim will permanently transfer the `BRAND_OWNER` permissions to the requester and demote you. This action cannot be undone.
            </p>
            
            <textarea
              className="w-full sm:text-sm border-gray-300 rounded-md shadow-sm mb-4 bg-white"
              rows={3}
              placeholder="Add optional internal resolution notes (e.g. why you are rejecting)..."
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
            />

            <div className="flex space-x-3">
               <Button 
                 variant="danger" 
                 disabled={isResolving}
                 onClick={() => handleResolve('REJECTED')}
               >
                 Reject Claim
               </Button>
               <Button 
                 variant="success" 
                 disabled={isResolving}
                 onClick={() => handleResolve('APPROVED')}
               >
                 Approve & Transfer Ownership
               </Button>
            </div>
         </div>
      )}

    </div>
  );
};

export default RequestDetails;
