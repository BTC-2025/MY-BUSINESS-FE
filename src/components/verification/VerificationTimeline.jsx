import React from 'react';
import Badge from '../common/Badge';

const StatusConfig = {
   PENDING: { color: 'gray', label: 'Pending Submission' },
   UNDER_REVIEW: { color: 'warning', label: 'Under Review' },
   APPROVED: { color: 'success', label: 'Verified' },
   REJECTED: { color: 'error', label: 'Rejected' },
   REVERIFICATION_REQUIRED: { color: 'warning', label: 'Action Required' }
};

const VerificationTimeline = ({ request }) => {
  if (!request) return null;

  return (
    <div className="flow-root mt-4">
      <ul className="-mb-8">
        {request.auditLog?.map((event, eventIdx) => (
          <li key={event._id || eventIdx}>
            <div className="relative pb-8">
              {eventIdx !== request.auditLog.length - 1 ? (
                <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></span>
              ) : null}
              <div className="relative flex space-x-3">
                <div>
                  <span className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center ring-8 ring-white">
                    <svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                </div>
                <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                  <div>
                    <p className="text-sm text-gray-500">
                      {event.action} <span className="font-medium text-gray-900">{event.details}</span>
                    </p>
                  </div>
                  <div className="text-right text-sm whitespace-nowrap text-gray-500">
                    <time dateTime={event.timestamp}>{new Date(event.timestamp).toLocaleString()}</time>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
        {/* Current State Marker */}
        <li>
          <div className="relative pb-8">
             <div className="relative flex space-x-3">
                <div>
                  <span className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center ring-8 ring-white">
                     <span className="h-2.5 w-2.5 rounded-full bg-gray-400" />
                  </span>
                </div>
                <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                  <div>
                     <p className="text-sm font-medium text-gray-900">Current Status</p>
                  </div>
                  <div className="text-right text-sm whitespace-nowrap text-gray-500">
                     <Badge variant={StatusConfig[request.status]?.color || 'gray'}>
                        {StatusConfig[request.status]?.label || request.status}
                     </Badge>
                  </div>
                </div>
             </div>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default VerificationTimeline;
