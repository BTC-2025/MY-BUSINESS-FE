import React from 'react';
import { Link } from 'react-router-dom';
import Badge from '../common/Badge';
import CompletenessProgress from './CompletenessProgress';

const BusinessCard = ({ business }) => {
  const statusColorMap = {
    'DRAFT': 'gray',
    'PENDING_VERIFICATION': 'yellow',
    'ACTIVE': 'success',
    'SUSPENDED': 'warning',
    'REJECTED': 'danger'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 truncate">
              {business.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {business.primaryCategory?.name || 'Uncategorized'} • {business.businessType || 'Storefront'}
            </p>
          </div>
          <Badge variant={statusColorMap[business.status] || 'default'}>
            {business.status.replace('_', ' ')}
          </Badge>
        </div>

        <div className="mt-4 mb-5">
           <CompletenessProgress score={business.completenessScore} />
           {business.completenessScore < 100 && (
             <p className="text-xs text-gray-500 mt-2">Finish your profile to rank higher in searches.</p>
           )}
        </div>

      </div>
      
      <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex justify-between items-center">
         <span className="text-xs text-gray-500">
           Added {new Date(business.createdAt).toLocaleDateString()}
         </span>
         <div className="space-x-3">
           <Link 
             to={`/dashboard/businesses/${business._id}`} 
             className="text-sm font-medium text-gray-600 hover:text-gray-900"
           >
             View Details
           </Link>
           <Link 
             to={`/dashboard/businesses/${business._id}/edit`} 
             className="text-sm font-medium text-blue-600 hover:text-blue-800"
           >
             Edit
           </Link>
         </div>
      </div>
    </div>
  );
};

export default BusinessCard;
