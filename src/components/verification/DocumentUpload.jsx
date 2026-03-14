import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { verificationService } from '../../services/verificationService';
import Button from '../common/Button';
import Input from '../common/Input';

const DocumentUpload = ({ requestId, onSuccess }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [docType, setDocType] = useState('');
  const [fileUrl, setFileUrl] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!docType || !fileUrl) {
       toast.error('Please specify document type and provider a valid URL');
       return;
    }

    try {
      setIsUploading(true);
      await verificationService.uploadDocument({
         verificationRequestId: requestId,
         documentType: docType,
         fileUrl: fileUrl
      });
      toast.success('Document attached securely');
      setDocType('');
      setFileUrl('');
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to attach document');
    } finally {
      setIsUploading(false);
    }
  };

  const handleTestOTP = async () => {
    try {
       setIsUploading(true);
       await verificationService.verifyOTP(requestId);
       toast.success('Test Auto-verified successfully via OTP mock');
       if (onSuccess) onSuccess();
    } catch (err) {
       toast.error(err.response?.data?.error || 'Failed to auto-verify');
    } finally {
       setIsUploading(false);
    }
  };

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 mt-6">
       <h4 className="text-lg font-medium text-gray-900 mb-4">Attach Evidence</h4>
       
       <form onSubmit={handleUpload} className="space-y-4">
         <div>
            <label className="block text-sm font-medium text-gray-700">Document Classification</label>
            <select
               className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md bg-white"
               value={docType}
               onChange={(e) => setDocType(e.target.value)}
            >
               <option value="">-- Choose Evidence Type --</option>
               <option value="UTILITY_BILL">Utility Bill (Energy/Water)</option>
               <option value="TAX_ID">Tax ID registration</option>
               <option value="LICENSE">Local Operating License</option>
            </select>
         </div>

         <div>
            <label className="block text-sm font-medium text-gray-700">Document URL (Mock S3 Upload)</label>
            <Input 
               value={fileUrl}
               onChange={(e) => setFileUrl(e.target.value)}
               placeholder="https://bucket.s3.aws.fake/doc.pdf"
            />
         </div>

         <div className="flex gap-3">
             <Button type="submit" disabled={isUploading}>
                {isUploading ? 'Uploading...' : 'Submit Document'}
             </Button>
             
             {/* Developer specific fast-pass for testing */}
             <Button type="button" variant="outline" onClick={handleTestOTP} disabled={isUploading} className="border-indigo-300 text-indigo-700">
                Mock Auto-Verify (OTP test hook)
             </Button>
         </div>
       </form>
    </div>
  );
};

export default DocumentUpload;
