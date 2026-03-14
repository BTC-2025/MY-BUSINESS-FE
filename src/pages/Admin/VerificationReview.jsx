import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { verificationService } from '../../../services/verificationService';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import Badge from '../../../components/common/Badge';
import Modal from '../../../components/common/Modal';
import Button from '../../../components/common/Button';

const VerificationReview = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Resolution Modal State
  const [activeRequest, setActiveRequest] = useState(null);
  const [isResolving, setIsResolving] = useState(false);
  const [resolutionStatus, setResolutionStatus] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setIsLoading(true);
      // Fetch specifically Under Review and Pending queue files representing applications desiring approval
      const res = await verificationService.getAdminReviewList('UNDER_REVIEW');
      setRequests(res.data);
    } catch (err) {
      toast.error('Failed to load pending queue');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResolveOpen = (req) => {
      setActiveRequest(req);
      setResolutionStatus('');
      setAdminNotes('');
      setRejectionReason('');
      setIsResolving(true);
  };

  const submitResolution = async (e) => {
      e.preventDefault();
      try {
         setIsLoading(true);
         await verificationService.resolveRequest(activeRequest._id, resolutionStatus, adminNotes, rejectionReason);
         toast.success(`Request successfully mapped against ${resolutionStatus}`);
         setIsResolving(false);
         fetchRequests();
      } catch (err) {
         toast.error(err.response?.data?.error || 'Failed to resolve request');
      } finally {
         setIsLoading(false);
      }
  };

  if (isLoading && requests.length === 0) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 space-y-8">
      
      <div className="border-b border-gray-200 pb-5">
         <h1 className="text-3xl font-bold text-gray-900">Admin Moderation Zone</h1>
         <p className="text-sm text-gray-500 mt-2">
           Internal employee dashboard capturing businesses currently listed `UNDER REVIEW' expecting physical data confirmations.
         </p>
      </div>

      {requests.length === 0 ? (
         <EmptyState 
            title="Moderation Queue Cleared"
            description="There are currently zero businesses pending verification reviews."
         />
      ) : (
         <div className="bg-white shadow overflow-hidden sm:rounded-lg">
             <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                   <tr>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Business / Requester</th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method Flow</th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                   </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {requests.map(req => (
                        <tr key={req._id}>
                           <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">{req.businessId?.name}</div>
                              <div className="text-sm text-gray-500">{req.requester?.email || 'Unknown User'}</div>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {new Date(req.createdAt).toLocaleDateString()}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap">
                              <Badge variant="blue">{req.method.replace('_', ' ')}</Badge>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <Button size="sm" onClick={() => handleResolveOpen(req)}>Resolve Queue Item</Button>
                           </td>
                        </tr>
                    ))}
                </tbody>
             </table>
         </div>
      )}

      {/* Admin Action Modal Overlay */}
      <Modal isOpen={isResolving} onClose={() => setIsResolving(false)} title={`Moderate: ${activeRequest?.businessId?.name}`}>
          <form onSubmit={submitResolution} className="space-y-4">
             <div>
                <label className="block text-sm font-medium text-gray-700">Audit Status Path</label>
                <select
                   className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                   value={resolutionStatus}
                   onChange={(e) => setResolutionStatus(e.target.value)}
                   required
                >
                   <option value="">-- Declare Execution Rule --</option>
                   <option value="APPROVED">APPROVE Request</option>
                   <option value="REVERIFICATION_REQUIRED">Demote state to Reverse Audit (Suspends profile, restarts flow)</option>
                   <option value="REJECTED">Kill Identity (Denies branch unconditionally)</option>
                </select>
             </div>

             {(resolutionStatus === 'REJECTED' || resolutionStatus === 'REVERIFICATION_REQUIRED') && (
                <div>
                   <label className="block text-sm font-medium text-gray-700">Public Explaining Cause (Sent to User)</label>
                   <Input 
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="e.g. Utility bill was visibly tampered"
                      required
                   />
                </div>
             )}

             <div>
                <label className="block text-sm font-medium text-gray-700">Internal Review Notes</label>
                <textarea
                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                   rows={3}
                   value={adminNotes}
                   onChange={(e) => setAdminNotes(e.target.value)}
                   placeholder="Audit logs kept for internal company tracking"
                />
             </div>

             <div className="flex justify-end gap-3 pt-4 border-t">
                <Button type="button" variant="outline" onClick={() => setIsResolving(false)}>Exit Console</Button>
                <Button type="submit" variant="primary" disabled={isLoading || !resolutionStatus}>
                   Execute Judgment Override
                </Button>
             </div>
          </form>
      </Modal>
    </div>
  );
};

export default VerificationReview;
