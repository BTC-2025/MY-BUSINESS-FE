import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { locationService } from '../../../services/locationService';
import Loader from '../../../components/common/Loader';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';

const LocationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchLocation();
    // eslint-disable-next-line
  }, [id]);

  const fetchLocation = async () => {
    try {
      const res = await locationService.getLocations();
      const loc = res.data.find(l => l._id === id);
      if (loc) {
         setLocation(loc);
      } else {
         toast.error('Location not found');
         navigate('/dashboard/locations');
      }
    } catch (error) {
       toast.error('Failed to load location details.');
       navigate('/dashboard/locations');
    } finally {
       setIsLoading(false);
    }
  };

  if (isLoading || !location) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      
      <div className="flex items-center justify-between">
         <div>
            <div className="flex items-center gap-3">
               <h1 className="text-3xl font-bold text-gray-900">{location.name}</h1>
               <Badge variant={location.status === 'ACTIVE' ? 'success' : 'gray'}>{location.status?.replace('_', ' ')}</Badge>
            </div>
            <p className="text-gray-500 mt-1">
              Branch of <Link to={`/dashboard/businesses/${location.businessId?._id}`} className="text-blue-600 hover:underline">{location.businessId?.name}</Link>
              {location.groupId && <span> • Group: {location.groupId.name}</span>}
              {location.branchCode && <span> • Code: {location.branchCode}</span>}
            </p>
         </div>
         <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate('/dashboard/locations')}>Back to List</Button>
            <Link to={`/dashboard/locations/${location._id}/edit`}>
               <Button variant="primary">Edit Branch</Button>
            </Link>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Contact Block */}
        <div className="bg-white rounded-lg shadow p-6 border-t-4 border-blue-500 h-fit text-sm">
           <h3 className="text-lg font-medium border-b pb-2 mb-4 text-gray-800">Branch Details</h3>
           <div className="space-y-3">
             <p><span className="font-medium text-gray-700 w-24 inline-block">Phone:</span> {location.phone || '—'}</p>
             <p><span className="font-medium text-gray-700 w-24 inline-block">Email:</span> {location.email || '—'}</p>
             <p><span className="font-medium text-gray-700 w-24 inline-block">Manager:</span> {location.manager ? `${location.manager.firstName} ${location.manager.lastName}` : 'Unassigned'}</p>
             <div className="pt-3">
               <span className="font-medium text-gray-700 block mb-1">Local Address:</span>
               <p className="text-gray-600">
                 {location.address?.line1}<br/>
                 {location.address?.line2 && <>{location.address.line2}<br/></>}
                 {location.address?.city}, {location.address?.state} {location.address?.zip}<br/>
                 {location.address?.country}
               </p>
             </div>
           </div>
        </div>

        {/* Analytics Placeholder Block */}
        <div className="bg-white rounded-lg shadow p-6 md:col-span-2 border-t-4 border-green-500">
           <h3 className="text-lg font-medium border-b pb-2 mb-4 text-gray-800">Branch Performance Analytics</h3>
           
           <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg text-center border">
                 <p className="text-sm text-gray-500 font-medium">Local Impressions</p>
                 <p className="text-2xl font-bold text-gray-900">12,450</p>
                 <span className="text-xs text-green-600">↑ 14% vs last mo</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center border">
                 <p className="text-sm text-gray-500 font-medium">Direction Requests</p>
                 <p className="text-2xl font-bold text-gray-900">842</p>
                 <span className="text-xs text-green-600">↑ 5% vs last mo</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center border">
                 <p className="text-sm text-gray-500 font-medium">Profile Clicks</p>
                 <p className="text-2xl font-bold text-gray-900">3,120</p>
                 <span className="text-xs text-red-500">↓ 2% vs last mo</span>
              </div>
           </div>

           <div className="h-48 bg-gray-100 rounded flex items-center justify-center border border-dashed border-gray-300">
              <p className="text-gray-500 italic">Traffic Comparison Chart visualization mapping against global Business average to be implemented here.</p>
           </div>
        </div>

      </div>

    </div>
  );
};

export default LocationDetails;
