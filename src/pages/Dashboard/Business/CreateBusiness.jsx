import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { categoryService } from '../../../services/categoryService';
import { businessService } from '../../../services/businessService';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import DynamicFormRenderer from '../../../components/common/DynamicFormRenderer';
import Loader from '../../../components/common/Loader';

const CreateBusiness = () => {
  const { register, handleSubmit, formState: { errors, isValid }, reset } = useForm({ mode: 'onBlur' });
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [dynamicFields, setDynamicFields] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await categoryService.fetchCategories(null);
        setCategories(res.data);
      } catch (err) {
        toast.error('Failed to load categories');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCats();
  }, []);

  useEffect(() => {
    const fetchDynamicFields = async () => {
      if (!selectedCategory) {
        setDynamicFields([]);
        return;
      }
      try {
        setIsLoading(true);
        const res = await categoryService.fetchCategoryFields(selectedCategory);
        setDynamicFields(res.data.fields);
        // Do not reset the entire form on category change or they lose Name/Email! 
        // Just clear dynamic_ prefix keys if needed manually, or let backend ignore unmapped keys.
      } catch (err) {
        toast.error('Failed to load category schema');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDynamicFields();
  }, [selectedCategory]);

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      
      // Separate out dynamicData from root level payload
      const dynamicData = {};
      const payload = { ...data };
      
      Object.keys(data).forEach(key => {
        if (key.startsWith('dynamic_')) {
           const actualKey = key.replace('dynamic_', '');
           dynamicData[actualKey] = data[key];
           delete payload[key]; // Remove from root
        }
      });
      
      payload.dynamicData = dynamicData;

      await businessService.createBusiness(payload);
      toast.success('Business Profile Created successfully!');
      navigate('/dashboard/businesses');
    } catch (error) {
       toast.error(error.response?.data?.error || 'Failed to create business');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading && categories.length === 0) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New Business Profile</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white shadow overflow-hidden sm:rounded-lg sm:p-6">
        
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
           <Button type="button" variant="outline" onClick={() => navigate('/dashboard/businesses')}>
             Cancel
           </Button>
           <Button type="submit" disabled={isSubmitting}>
             {isSubmitting ? 'Saving...' : 'Create Business'}
           </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateBusiness;
