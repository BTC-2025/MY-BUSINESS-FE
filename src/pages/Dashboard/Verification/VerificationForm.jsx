import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { verificationService } from '../../../services/verificationService';
import { businessService } from '../../../services/businessService';
import Loader from '../../../components/common/Loader';
import Button from '../../../components/common/Button';

const VerificationForm = () => {
   const navigate = useNavigate();
   const [businesses, setBusinesses] = useState([]);
   const [isLoading, setIsLoading] = useState(true);
   const [isSubmitting, setIsSubmitting] = useState(false);
   
   const [selectedBusiness, setSelectedBusiness] = useState('');
   const [method, setMethod] = useState('');

   useEffect(() => {
      fetchBusinesses();
   }, []);

   const fetchBusinesses = async () => {
      try {
         setIsLoading(true);
         const res = await businessService.getMyBusinesses();
         // Only permit verifications on non-active businesses
         const eligible = res.data.filter(b => b.status === 'DRAFT' || b.status === 'REVERIFICATION_REQUIRED');
         setBusinesses(eligible);
      } catch (err) {
         toast.error('Failed to load eligible businesses');
      } finally {
         setIsLoading(false);
      }
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      if (!selectedBusiness || !method) {
         toast.error('Please select both a business and a verification method');
         return;
      }

      try {
         setIsSubmitting(true);
         const payload = {
            businessId: selectedBusiness,
            method
         };
         await verificationService.createRequest(payload);
         toast.success('Verification Request submitted successfully');
         navigate('/dashboard/verification');
      } catch (err) {
         toast.error(err.response?.data?.error || 'Failed to submit request');
      } finally {
         setIsSubmitting(false);
      }
   };

   if (isLoading) return <Loader />;

   return (
      <div className="max-w-4xl mx-auto py-8 lg:px-8 space-y-6">
         
         <div className="border-b border-gray-200 pb-5">
            <h1 className="text-2xl font-bold text-gray-900">Initiate Business Verification</h1>
            <p className="text-sm text-gray-500 mt-1">Select an eligible business branch and commit to an identity verification path.</p>
         </div>

         {businesses.length === 0 ? (
            <div className="bg-white px-4 py-5 shadow sm:p-6 sm:rounded-lg text-center">
               <h3 className="text-lg leading-6 font-medium text-gray-900">No Eligible Businesses</h3>
               <div className="mt-2 max-w-xl mx-auto text-sm text-gray-500 text-center">
                  <p>All of your businesses are either already verified, or currently undergo review.</p>
               </div>
               <div className="mt-5 text-center">
                  <Button onClick={() => navigate('/dashboard/verification')} variant="outline">
                     Back to Verification Center
                  </Button>
               </div>
            </div>
         ) : (
            <form onSubmit={handleSubmit} className="bg-white px-4 py-5 shadow sm:p-6 sm:rounded-lg space-y-6 flex flex-col items-start min-w-full">
               
               <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700">Target Business Property <span className="text-red-500">*</span></label>
                  <select
                     className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                     value={selectedBusiness}
                     onChange={(e) => setSelectedBusiness(e.target.value)}
                  >
                     <option value="">-- Choose unverified business --</option>
                     {businesses.map(b => (
                        <option key={b._id} value={b._id}>{b.name}</option>
                     ))}
                  </select>
               </div>

               <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700">Verification Pathway <span className="text-red-500">*</span></label>
                  <select
                     className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                     value={method}
                     onChange={(e) => setMethod(e.target.value)}
                  >
                     <option value="">-- Choose validation path --</option>
                     <option value="DOCUMENT_UPLOAD">Rigorous Document Upload (Takes 48h)</option>
                     <option value="PHONE_OTP">Instant Phone Notification</option>
                     <option value="EMAIL_OTP">Instant Email Notification</option>
                     <option value="VIDEO">Virtual Video Call Scheduling</option>
                  </select>
               </div>

               <div className="pt-5 flex justify-end gap-3 w-full border-t">
                  <Button type="button" variant="outline" onClick={() => navigate('/dashboard/verification')}>Cancel</Button>
                  <Button type="submit" disabled={isSubmitting}>
                     {isSubmitting ? 'Generating Flow...' : 'Start Execution'}
                  </Button>
               </div>

            </form>
         )}

      </div>
   );
};

export default VerificationForm;
