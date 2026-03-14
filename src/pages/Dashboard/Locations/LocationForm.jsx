import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { locationService } from '../../../services/locationService';
import { businessService } from '../../../services/businessService';
import Loader from '../../../components/common/Loader';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';

const LocationForm = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const navigate = useNavigate();
  
  const [isLoading, setIsLoading] = useState(isEditMode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [businesses, setBusinesses] = useState([]);
  const [groups, setGroups] = useState([]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      status: 'ACTIVE'
    }
  });

  useEffect(() => {
    fetchDependencies();
    if (isEditMode) {
      fetchLocation();
    }
    // eslint-disable-next-line
  }, [id]);

  const fetchDependencies = async () => {
    try {
      const [bizRes, grpRes] = await Promise.all([
        businessService.getMyBusinesses(),
        locationService.getGroups()
      ]);
      setBusinesses(bizRes.data);
      setGroups(grpRes.data);
    } catch (err) {
      toast.error('Failed to load businesses and groups');
    }
  };

  const fetchLocation = async () => {
     // Fetching single location. We don't have a specific GET /locations/:id in the backend, but we can filter from getLocations.
     try {
        const res = await locationService.getLocations();
        const loc = res.data.find(l => l._id === id);
        if (loc) {
           reset({
              businessId: loc.businessId?._id || loc.businessId,
              groupId: loc.groupId?._id || loc.groupId || '',
              name: loc.name,
              branchCode: loc.branchCode || '',
              phone: loc.phone || '',
              email: loc.email || '',
              status: loc.status || 'ACTIVE',
              address: {
                 line1: loc.address?.line1 || '',
                 line2: loc.address?.line2 || '',
                 city: loc.address?.city || '',
                 state: loc.address?.state || '',
                 zip: loc.address?.zip || '',
                 country: loc.address?.country || ''
              }
           });
        } else {
           toast.error('Location not found');
           navigate('/dashboard/locations');
        }
     } catch (err) {
        toast.error('Failed to load location data');
     } finally {
        setIsLoading(false);
     }
  };

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      // Clean up empty groupId
      if (!data.groupId) delete data.groupId;

      if (isEditMode) {
        await locationService.updateLocation(id, data);
        toast.success('Location updated successfully');
      } else {
        await locationService.createLocation(data);
        toast.success('Location created successfully');
      }
      navigate('/dashboard/locations');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save location');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditMode ? 'Edit Branch Location' : 'Add New Branch Location'}
        </h1>
        <Button variant="outline" onClick={() => navigate('/dashboard/locations')}>Cancel</Button>
      </div>

      <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Target Business Profile <span className="text-red-500">*</span></label>
              <select
                {...register('businessId', { required: 'Please select a master business profile' })}
                disabled={isEditMode}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md disabled:bg-gray-100"
              >
                <option value="">-- Choose a business --</option>
                {businesses.map(b => (
                   <option key={b._id} value={b._id}>{b.name}</option>
                ))}
              </select>
              {errors.businessId && <p className="mt-1 text-sm text-red-600">{errors.businessId.message}</p>}
            </div>

            <div className="sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">Branch Name <span className="text-red-500">*</span></label>
              <Input 
                {...register('name', { required: 'Branch name is required' })} 
                placeholder="e.g. Downtown Outlet"
                error={errors.name?.message}
              />
            </div>

            <div className="sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">Branch Code</label>
              <Input 
                {...register('branchCode')} 
                placeholder="e.g. DT-001"
              />
            </div>

            <div className="sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">Business Group (Optional)</label>
              <select
                {...register('groupId')}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="">-- Unassigned --</option>
                {groups.map(g => (
                   <option key={g._id} value={g._id}>{g.name}</option>
                ))}
              </select>
            </div>
            
            <div className="sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">Branch Status</label>
              <select
                {...register('status')}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="ACTIVE">Active</option>
                <option value="CLOSED_TEMPORARILY">Closed Temporarily</option>
                <option value="CLOSED_PERMANENTLY">Closed Permanently</option>
                <option value="COMING_SOON">Coming Soon</option>
              </select>
            </div>

          </div>

          <div className="pt-6 border-t border-gray-200">
             <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Branch Contact & Address</h3>
             
             <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                
                <div className="sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                  <Input {...register('phone')} />
                </div>
                
                <div className="sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700">Email Address</label>
                  <Input type="email" {...register('email')} />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Address Line 1 <span className="text-red-500">*</span></label>
                  <Input {...register('address.line1', { required: 'Address Line 1 is required' })} error={errors.address?.line1?.message} />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Address Line 2</label>
                  <Input {...register('address.line2')} />
                </div>

                <div className="sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700">City <span className="text-red-500">*</span></label>
                  <Input {...register('address.city', { required: 'City is required' })} error={errors.address?.city?.message} />
                </div>

                <div className="sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700">State / Province</label>
                  <Input {...register('address.state')} />
                </div>

                <div className="sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700">ZIP / Postal Code</label>
                  <Input {...register('address.zip')} />
                </div>

                <div className="sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700">Country <span className="text-red-500">*</span></label>
                  <Input {...register('address.country', { required: 'Country is required' })} error={errors.address?.country?.message} />
                </div>

             </div>
          </div>

          <div className="flex justify-end pt-5 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={() => navigate('/dashboard/locations')} className="mr-3">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : (isEditMode ? 'Update Location' : 'Create Location')}
            </Button>
          </div>

        </form>
      </div>

    </div>
  );
};

export default LocationForm;
