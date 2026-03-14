import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ownershipService } from '../../../services/ownershipService';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';

const ClaimBusiness = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const requestType = watch('requestType', 'NEW_CLAIM');

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      
      // Convert single string document URL into array as backend expects
      const payload = {
        ...data,
        documents: data.documentUrl ? [data.documentUrl] : []
      };
      delete payload.documentUrl;

      await ownershipService.createRequest(payload);
      toast.success('Ownership request submitted successfully!');
      navigate('/dashboard/ownership');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to submit request');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="md:flex md:items-center md:justify-between mb-6">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Claim a Business
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Submit an application to take over management of a business profile.
          </p>
        </div>
      </div>

      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            <div>
               <label className="block text-sm font-medium text-gray-700">Type of Claim</label>
               <select
                 {...register('requestType')}
                 className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
               >
                 <option value="NEW_CLAIM">New Claim (Business is unclaimed)</option>
                 <option value="TRANSFER">Transfer (Business is currently managed by someone else)</option>
               </select>
            </div>

            <div>
               <label className="block text-sm font-medium text-gray-700">
                 Target Business ID <span className="text-red-500">*</span>
               </label>
               <p className="text-xs text-gray-500 mb-2">
                 Provide the exact MongoDB ObjectId of the business you wish to claim. (Found in the URL of standard Business profiles /businesses/ID )
               </p>
               <Input
                 {...register('businessId', { required: 'Business ID is required' })}
                 error={errors.businessId?.message}
                 placeholder="e.g. 64ae5f2d7a22..."
               />
            </div>

            <div>
               <label className="block text-sm font-medium text-gray-700">
                 Proof of Ownership Document URL
               </label>
               <p className="text-xs text-gray-500 mb-2">
                 Please provide a link to a document (e.g., utility bill, tax document, ID cache) proving you represent this entity.
               </p>
               <Input
                 type="url"
                 {...register('documentUrl')}
                 placeholder="https://drive.google.com/..."
               />
            </div>

            <div>
               <label className="block text-sm font-medium text-gray-700">
                 Message to Current Owner / Admins
               </label>
               <div className="mt-1">
                 <textarea
                   {...register('notes')}
                   rows={4}
                   className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                   placeholder={requestType === 'TRANSFER' ? "Please transfer this to me, I am the new general manager." : "I am claiming my new listing."}
                 />
               </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-200 gap-3">
               <Button type="button" variant="outline" onClick={() => navigate('/dashboard/ownership')}>
                 Cancel
               </Button>
               <Button type="submit" disabled={isSubmitting}>
                 {isSubmitting ? 'Submitting...' : 'Submit Claim Request'}
               </Button>
            </div>
            
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClaimBusiness;
