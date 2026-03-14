import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { businessService } from '../../../services/businessService';
import Loader from '../../../components/common/Loader';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import CompletenessProgress from '../../../components/business/CompletenessProgress';

const BusinessDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBiz = async () => {
      try {
        const res = await businessService.getBusinessById(id);
        setBusiness(res.data);
      } catch (err) {
        toast.error('Failed to load business details');
        navigate('/dashboard/businesses');
      } finally {
        setIsLoading(false);
      }
    };
    fetchBiz();
  }, [id, navigate]);

  if (isLoading || !business) return <Loader />;

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="flex justify-between items-start">
         <div>
            <h1 className="text-3xl font-bold text-gray-900">{business.name}</h1>
            <p className="text-gray-500 mt-1">
              {business.primaryCategory?.name} • {business.businessType?.replace('_', ' ')}
            </p>
            <div className="mt-3">
              <Badge variant="info" className="mr-2">{business.status?.replace('_', ' ')}</Badge>
            </div>
         </div>
         <div className="flex space-x-3">
           <Link to={`/dashboard/businesses/${business._id}/edit`}>
             <Button variant="outline">Edit Profile</Button>
           </Link>
           {/* In a real scenario we'd query User roles for TEAM_DELETE here */}
           <Button variant="danger" onClick={async () => {
               if(window.confirm('Delete this business forever?')) {
                   await businessService.deleteBusiness(business._id);
                   toast.success('Deleted');
                   navigate('/dashboard/businesses');
               }
           }}>Delete</Button>
         </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
         <h3 className="text-lg font-medium border-b pb-2 mb-4">Profile Completeness</h3>
         <CompletenessProgress score={business.completenessScore} />
         <p className="text-sm text-gray-500 mt-3 text-center">Score drives search ranking. Add more details to boost it!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6 h-fit">
           <h3 className="text-lg font-medium border-b pb-2 mb-4">Contact & Location</h3>
           <div className="space-y-3 text-sm">
             <p><span className="font-medium text-gray-700 w-24 inline-block">Email:</span> {business.email || '—'}</p>
             <p><span className="font-medium text-gray-700 w-24 inline-block">Phone:</span> {business.phone || '—'}</p>
             <p><span className="font-medium text-gray-700 w-24 inline-block">Website:</span> {business.website ? <a href={business.website} className="text-blue-600 hover:underline">{business.website}</a> : '—'}</p>
             <div className="pt-3">
               <span className="font-medium text-gray-700 block mb-1">Address:</span>
               <p className="text-gray-600">
                 {business.address?.line1}<br/>
                 {business.address?.city && business.address?.state ? `${business.address.city}, ${business.address.state} ${business.address.zip}` : '—'}
               </p>
             </div>
           </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 h-fit">
           <h3 className="text-lg font-medium border-b pb-2 mb-4">Specific Config Variables (Dynamic Maps)</h3>
           {business.dynamicData && Object.keys(business.dynamicData).length > 0 ? (
             <ul className="space-y-2 text-sm text-gray-600">
                {Object.keys(business.dynamicData).map(key => (
                  <li key={key} className="flex justify-between border-b pb-2 last:border-0 hover:bg-gray-50 p-1">
                    <span className="font-medium">{key}</span> 
                    <span>{
                        Array.isArray(business.dynamicData[key]) 
                          ? business.dynamicData[key].join(', ')
                          : String(business.dynamicData[key])
                    }</span>
                  </li>
                ))}
             </ul>
           ) : (
             <p className="text-sm text-gray-500">No category specific fields provided.</p>
           )}
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
           <h3 className="text-lg font-medium border-b pb-2 mb-4">About the Business</h3>
           <p className="text-sm text-gray-700 whitespace-pre-wrap">
             {business.description || 'No description provided.'}
           </p>
        </div>
      </div>
    </div>
  );
};

export default BusinessDetails;
