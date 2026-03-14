import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { categoryService } from '../../../services/categoryService';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import DynamicFormRenderer from '../../../components/common/DynamicFormRenderer';
import Loader from '../../../components/common/Loader';

const BusinessFormExample = () => {
  const { register, handleSubmit, formState: { errors, isValid }, reset } = useForm({ mode: 'onBlur' });
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [dynamicFields, setDynamicFields] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Fetch Main Categories on mount
  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await categoryService.fetchCategories(null); // Get root categories
        setCategories(res.data);
      } catch (err) {
        toast.error('Failed to load categories');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCats();
  }, []);

  // 2. Fetch specific Dynamic config when a Category is selected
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
        reset(); // Reset form when category changes to clear obsolete registered fields
      } catch (err) {
        toast.error('Failed to load category schema');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDynamicFields();
  }, [selectedCategory, reset]);

  const onSubmit = (data) => {
    console.log("Form Submitted Data:", data);
    toast.success('Form handled successfully! Check console for simulated payload.');
  };

  if (isLoading && categories.length === 0) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New Business Profile</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
        
        {/* Standard Fixed Fields */}
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6 border-b pb-6">
          <div className="sm:col-span-4">
            <label className="block text-sm font-medium text-gray-700">Business Name</label>
            <div className="mt-1">
              <Input
                {...register('businessName', { required: 'Business Name is required' })}
                error={errors.businessName?.message}
                placeholder="e.g. Acme Corporation"
              />
            </div>
          </div>

          <div className="col-span-6 sm:col-span-3">
             <label className="block text-sm font-medium text-gray-700">Primary Category</label>
             <select
               value={selectedCategory}
               onChange={(e) => setSelectedCategory(e.target.value)}
               className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
             >
               <option value="">Select a Category...</option>
               {categories.map((cat) => (
                 <option key={cat._id} value={cat._id}>{cat.name}</option>
               ))}
             </select>
          </div>
        </div>

        {/* Dynamic Fields Section Injected via Context */}
        {selectedCategory && (
          <DynamicFormRenderer 
            fields={dynamicFields} 
            register={register} 
            errors={errors} 
          />
        )}

        <div className="pt-5 flex justify-end">
           <Button type="button" variant="outline" className="mr-3">
             Cancel
           </Button>
           <Button type="submit">
             Save Profile
           </Button>
        </div>
      </form>
    </div>
  );
};

export default BusinessFormExample;
