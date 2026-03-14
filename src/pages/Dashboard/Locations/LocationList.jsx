import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { locationService } from '../../../services/locationService';
import { businessService } from '../../../services/businessService';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import AssignManagerModal from '../../../components/locations/AssignManagerModal';
import BulkUpdateUI from '../../../components/locations/BulkUpdateUI';

const LocationList = () => {
  const [locations, setLocations] = useState([]);
  const [businesses, setBusinesses] = useState([]);
  const [selectedBusiness, setSelectedBusiness] = useState('');
  
  const [isLoading, setIsLoading] = useState(true);
  
  // Selection state for Bulk Update
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);

  // Manager Modal state
  const [isManagerModalOpen, setIsManagerModalOpen] = useState(false);
  const [activeLocation, setActiveLocation] = useState(null);

  useEffect(() => {
    // Standard setup involves mapping owned businesses first so users can filter by them
    fetchBusinesses();
  }, []);

  useEffect(() => {
    fetchLocations();
  }, [selectedBusiness]);

  const fetchBusinesses = async () => {
    try {
      const res = await businessService.getMyBusinesses();
      setBusinesses(res.data);
    } catch(err) {
      toast.error('Failed to load filter properties');
    }
  }

  const fetchLocations = async () => {
    try {
      setIsLoading(true);
      const filters = selectedBusiness ? { businessId: selectedBusiness } : {};
      const res = await locationService.getLocations(filters);
      setLocations(res.data);
      setSelectedIds([]); // reset selections on fetch
    } catch (err) {
      toast.error('Failed to load locations');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) setSelectedIds(locations.map(l => l._id));
    else setSelectedIds([]);
  };

  const handleSelectOne = (e, id) => {
    if (e.target.checked) setSelectedIds(prev => [...prev, id]);
    else setSelectedIds(prev => prev.filter(item => item !== id));
  };
  
  const handleAssignManagerClick = (loc) => {
      setActiveLocation(loc);
      setIsManagerModalOpen(true);
  };

  if (isLoading && locations.length === 0) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 space-y-6">
      
      <div className="flex justify-between items-center mb-6">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Branch Locations</h1>
            <p className="text-sm text-gray-500 mt-1">Manage physical store branches.</p>
         </div>
         <div className="flex gap-2 text-sm text-gray-700">
             <Link to="/dashboard/groups"><Button variant="outline">Manage Groups</Button></Link>
             <Link to="/dashboard/locations/new"><Button variant="primary">Add New Branch</Button></Link>
         </div>
      </div>

      {/* Filters and Toolbar */}
      <div className="bg-white p-4 shadow rounded-lg flex flex-col sm:flex-row justify-between items-center gap-4">
         <div className="flex items-center gap-3">
            <span className="font-medium text-sm text-gray-700">Filter by Brand:</span>
            <select
               value={selectedBusiness}
               onChange={(e) => setSelectedBusiness(e.target.value)}
               className="block w-48 pl-3 pr-10 py-1.5 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
               <option value="">All Brands</option>
               {businesses.map(b => (
                  <option key={b._id} value={b._id}>{b.name}</option>
               ))}
            </select>
         </div>

         {selectedIds.length > 0 && (
            <div className="flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-md border border-blue-100">
               <span className="text-sm font-medium text-blue-800">{selectedIds.length} branches selected</span>
               <Button size="sm" onClick={() => setIsBulkModalOpen(true)}>Bulk Actions</Button>
            </div>
         )}
      </div>

      {locations.length === 0 ? (
        <EmptyState 
           title="No Branch Locations"
           description="You have not mapped any physical branches yet."
           action={<Link to="/dashboard/locations/new"><Button className="mt-4">Add Branch</Button></Link>}
        />
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
           <table className="min-w-full divide-y divide-gray-200">
             <thead className="bg-gray-50">
               <tr>
                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                   <input 
                      type="checkbox" 
                      onChange={handleSelectAll}
                      checked={selectedIds.length === locations.length && locations.length > 0}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                   />
                 </th>
                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Branch/Brand</th>
                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">City</th>
                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Manager</th>
                 <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
               </tr>
             </thead>
             <tbody className="bg-white divide-y divide-gray-200">
                {locations.map(loc => (
                  <tr key={loc._id} className={selectedIds.includes(loc._id) ? 'bg-blue-50' : ''}>
                     <td className="px-6 py-4 whitespace-nowrap">
                       <input 
                          type="checkbox" 
                          checked={selectedIds.includes(loc._id)}
                          onChange={(e) => handleSelectOne(e, loc._id)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                       />
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap px-6 py-4">
                        <Link to={`/dashboard/locations/${loc._id}`} className="block">
                          <div className="text-sm font-medium text-gray-900 hover:text-blue-600">{loc.name} {loc.branchCode && `(${loc.branchCode})`}</div>
                          <div className="text-sm text-gray-500">{loc.businessId?.name || 'Unknown Brand'}</div>
                        </Link>
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {loc.address?.city}, {loc.address?.country}
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={loc.status === 'ACTIVE' ? 'success' : 'warning'}>{loc.status?.replace('_', ' ')}</Badge>
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {loc.manager ? (
                           <span>{loc.manager.firstName} {loc.manager.lastName}</span>
                        ) : (
                           <button onClick={(e) => { e.preventDefault(); handleAssignManagerClick(loc); }} className="text-blue-600 hover:underline text-xs">Assign</button>
                        )}
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link to={`/dashboard/locations/${loc._id}/edit`} className="text-blue-600 hover:text-blue-900">Edit</Link>
                     </td>
                  </tr>
                ))}
             </tbody>
           </table>
        </div>
      )}

      {isManagerModalOpen && activeLocation && (
        <AssignManagerModal 
           isOpen={isManagerModalOpen}
           onClose={() => setIsManagerModalOpen(false)}
           location={activeLocation}
           onSuccess={fetchLocations}
        />
      )}

      {isBulkModalOpen && selectedIds.length > 0 && (
         <BulkUpdateUI 
           isOpen={isBulkModalOpen}
           onClose={() => setIsBulkModalOpen(false)}
           selectedLocationIds={selectedIds}
           onSuccess={fetchLocations}
         />
      )}

    </div>
  );
};

export default LocationList;
