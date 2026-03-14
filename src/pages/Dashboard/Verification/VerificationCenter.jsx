import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { verificationService } from '../../../services/verificationService';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import VerificationTimeline from '../../../components/verification/VerificationTimeline';
import DocumentUpload from '../../../components/verification/DocumentUpload';
import Badge from '../../../components/common/Badge';

const VerificationCenter = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setIsLoading(true);
      const res = await verificationService.getMyRequests();
      setRequests(res.data);
    } catch (err) {
      toast.error('Failed to load verification history');
    } finally {
      setIsLoading(false);
    }
  };

  const statusColors = {
     PENDING: 'gray',
     UNDER_REVIEW: 'warning',
     APPROVED: 'success',
     REJECTED: 'error',
     REVERIFICATION_REQUIRED: 'warning'
  };

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 space-y-8">
      
      <div className="border-b border-gray-200 pb-5">
         <h1 className="text-3xl font-bold text-gray-900">Verification Center</h1>
         <p className="text-sm text-gray-500 mt-2">
           Track, execute, and monitor the authenticity status of your physical business branches to enable public visibility.
         </p>
      </div>

      {requests.length === 0 ? (
         <EmptyState 
            title="No Verifications Initialized"
            description="You have not requested formal verification for any properties yet."
         />
      ) : (
         <div className="space-y-6">
            {requests.map(req => (
               <div key={req._id} className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                     <div>
                       <h3 className="text-lg leading-6 font-medium text-gray-900">
                          {req.businessId?.name || 'Unknown Business'}
                       </h3>
                       <p className="mt-1 max-w-2xl text-sm text-gray-500">
                          Primary Method: <span className="font-semibold">{req.method.replace('_', ' ')}</span>
                       </p>
                     </div>
                     <Badge variant={statusColors[req.status] || 'gray'}>
                        {req.status}
                     </Badge>
                  </div>
                  
                  <div className="px-4 py-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                     
                     {/* Lifecycle Map */}
                     <div>
                        <h4 className="text-base font-medium text-gray-900 mb-4 border-b pb-2">Application Timeline</h4>
                        <VerificationTimeline request={req} />
                     </div>
                     
                     {/* Action Blocks */}
                     <div>
                        {req.status === 'REJECTED' && req.rejectionReason && (
                           <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
                              <div className="flex">
                                 <div className="ml-3">
                                    <p className="text-sm text-red-700">
                                       <strong className="font-medium text-red-800">Rejection Reason:</strong><br/>
                                       {req.rejectionReason}
                                    </p>
                                 </div>
                              </div>
                           </div>
                        )}

                        <h4 className="text-base font-medium text-gray-900 mb-4 border-b pb-2">Supporting Documents</h4>
                        {req.documents?.length === 0 ? (
                           <p className="text-sm text-gray-500 italic">No documents attached.</p>
                        ) : (
                           <ul className="divide-y divide-gray-200 border rounded-md">
                              {req.documents?.map(doc => (
                                 <li key={doc._id} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                                    <div className="w-0 flex-1 flex items-center">
                                       <span className="ml-2 flex-1 w-0 truncate text-blue-600 font-medium">
                                          {doc.documentType} Evidence
                                       </span>
                                    </div>
                                    <Badge variant={doc.status === 'PENDING' ? 'gray' : (doc.status === 'VERIFIED' ? 'success' : 'error')}>
                                       {doc.status}
                                    </Badge>
                                 </li>
                              ))}
                           </ul>
                        )}

                        {/* Enable uploading only when pending or under review to allow user to add more evidence */}
                        {(req.status === 'PENDING' || req.status === 'REVERIFICATION_REQUIRED') && (
                           <DocumentUpload requestId={req._id} onSuccess={fetchRequests} />
                        )}
                        
                        {req.status === 'APPROVED' && (
                           <div className="mt-6 bg-green-50 rounded-lg p-5 border border-green-200 text-center">
                              <span className="block text-3xl mb-2">🎉</span>
                              <p className="text-sm text-green-800 font-medium">This business is fully verified and active publicly!</p>
                           </div>
                        )}
                     </div>

                  </div>
               </div>
            ))}
         </div>
      )}
    </div>
  );
};

export default VerificationCenter;
