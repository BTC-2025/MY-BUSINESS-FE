import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { categoryService } from '../../../services/categoryService';
import { businessService } from '../../../services/businessService';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import DynamicFormRenderer from '../../../components/common/DynamicFormRenderer';
import Loader from '../../../components/common/Loader';

const EditBusiness = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [dynamicFields, setDynamicFields] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load existing business and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        // Fire parallel promises
        const [bizRes, catRes] = await Promise.all([
          businessService.getBusinessById(id),
          categoryService.fetchCategories(null)
        ]);
        
        const business = bizRes.data;
        setCategories(catRes.data);
        
        // Populate RHF state
        // We unpack dynamicData back into "dynamic_key" shape for the Form Renderer
        const formData = { ...business };
        
        // Handle address extraction securely
        formData.address = business.address || {};
        
        // Map dynamic form data keys back
        if (business.dynamicData) {
          Object.keys(business.dynamicData).forEach(key => {
            formData[`dynamic_${key}`] = business.dynamicData[key];
          });
        }
        
        // Extract strictly the ID if populate ran on primaryCategory
        const catId = business.primaryCategory?._id || business.primaryCategory;
        formData.primaryCategory = catId;
        setSelectedCategory(catId);
        
        reset(formData); // Hydrate RHF!

      } catch (err) {
        toast.error('Failed to load business data');
        navigate('/dashboard/businesses');
      } finally {
         setIsLoading(false);
      }
    };
    
    fetchData();
  }, [id, reset, navigate]);

  // Handle Dynamic Fields fetching on category mount/change
  useEffect(() => {
    const fetchDynamicFields = async () => {
      if (!selectedCategory) {
        setDynamicFields([]);
        return;
      }
      try {
        const res = await categoryService.fetchCategoryFields(selectedCategory);
        setDynamicFields(res.data.fields);
      } catch (err) {
        toast.error('Failed to load category schema');
      }
    };
    if(selectedCategory) fetchDynamicFields();
  }, [selectedCategory]);

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      
      const dynamicData = {};
      const payload = { ...data };
      
      Object.keys(data).forEach(key => {
        if (key.startsWith('dynamic_')) {
           const actualKey = key.replace('dynamic_', '');
           dynamicData[actualKey] = data[key];
           delete payload[key]; // Strip dynamic prefix from root
        }
      });
      
      // Clean up Mongo Mongoose internal traces so they aren't Patched manually
      delete payload._id;
      delete payload.__v;
      delete payload.createdAt;
      delete payload.updatedAt;
      delete payload.status; // Probably don't want users arbitrarily patching their own Status directly here, normally
      
      payload.dynamicData = dynamicData;

      await businessService.updateBusiness(id, payload);
      toast.success('Business Profile Updated successfully!');
      navigate(`/dashboard/businesses/${id}`);
    } catch (error) {
       toast.error(error.response?.data?.error || 'Failed to update business');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
         <h1 className="text-2xl font-bold text-gray-900">Edit Business Profile</h1>
      </div>
      
      {/* Intentionally abstracting form. Could be unified into components/business/BusinessForm.jsx later */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white shadow overflow-hidden sm:rounded-lg sm:p-6 mb-8">
        
        {/* Basic Information */}
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 border-b pb-2">Basic Information</h3>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            
            <div className="sm:col-span-3">
              <label className="block text-sm font-medium text-gray-700">Business Name *</label>
              <div className="mt-1">
                <Input
                  {...register('name', { required: 'Business Name is required' })}
                  error={errors.name?.message}
                />
              </div>
            </div>

            <div className="col-span-6 sm:col-span-3">
               <label className="block text-sm font-medium text-gray-700">Primary Category *</label>
               <select
                 {...register('primaryCategory', { required: 'Primary Category is required' })}
                 value={selectedCategory}
                 onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    register('primaryCategory').onChange(e); // Sync React Hook Form
                 }}
                 className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
               >
                 <option value="">Select a Category...</option>
                 {categories.map((cat) => (
                   <option key={cat._id} value={cat._id}>{cat.name}</option>
                 ))}
               </select>
               {errors.primaryCategory && <span className="text-sm text-red-500">{errors.primaryCategory.message}</span>}
            </div>

            <div className="col-span-6">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <div className="mt-1">
                <textarea
                  {...register('description')}
                  rows={3}
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
              </div>
            </div>
            
             <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Business Type</label>
              <select
                {...register('businessType')}
                className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="STOREFRONT">Storefront</option>
                <option value="SERVICE_AREA">Service Area</option>
                <option value="HYBRID">Hybrid</option>
              </select>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 border-b pb-2">Contact Details</h3>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
             <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <Input {...register('phone')} />
             </div>
             <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <Input type="email" {...register('email')} />
             </div>
             <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-gray-700">Website</label>
                <Input type="url" placeholder="https://" {...register('website')} />
             </div>
             <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-gray-700">Facebook URL</label>
                <Input type="url" placeholder="https://" {...register('socialLinks.facebook')} />
             </div>
          </div>
        </div>

        {/* Location Information */}
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 border-b pb-2">Location</h3>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
             <div className="col-span-6">
                <label className="block text-sm font-medium text-gray-700">Street Address</label>
                <Input {...register('address.line1')} />
             </div>
             <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">City</label>
                <Input {...register('address.city')} />
             </div>
             <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">State/Province</label>
                <Input {...register('address.state')} />
             </div>
             <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">ZIP / Postal Code</label>
                <Input {...register('address.zip')} />
             </div>
          </div>
        </div>

        {/* Dynamic Fields Section Injected via Context */}
        {selectedCategory && dynamicFields.length > 0 && (
          <DynamicFormRenderer 
            fields={dynamicFields} 
            register={register} 
            errors={errors} 
          />
        )}

        <div className="pt-5 flex justify-end space-x-3">
           <Button type="button" variant="outline" onClick={() => navigate(`/dashboard/businesses/${id}`)}>
             Cancel
           </Button>
           <Button type="submit" disabled={isSubmitting}>
             {isSubmitting ? 'Saving...' : 'Update Business'}
           </Button>
        </div>
      </form>
    </div>
  );
};

export default EditBusiness;
