import React, { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import { mediaService } from '../../services/mediaService';
import Modal from '../common/Modal';
import Button from '../common/Button';

const UploadModal = ({ isOpen, onClose, businessId, onSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [mediaType, setMediaType] = useState('EXTERIOR');
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
     if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
     }
  };

  const handleFile = (file) => {
     // Optional: Validate frontend type/size explicitly here if desired
     setSelectedFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
       toast.error('Please attach a valid file');
       return;
    }
    
    try {
      setIsUploading(true);
      await mediaService.uploadMedia(businessId, mediaType, selectedFile);
      toast.success('Media successfully published');
      setSelectedFile(null); // Reset
      if(onSuccess) onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failure compressing and uploading network item');
    } finally {
      setIsUploading(false);
    }
  };

  const resetState = () => {
     setSelectedFile(null);
     onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={resetState} title="Upload New Business Asset">
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
           <label className="block text-sm font-medium text-gray-700">Media Category</label>
           <select
             className="mt-1 block w-full pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
             value={mediaType}
             onChange={(e) => setMediaType(e.target.value)}
           >
             <option value="LOGO">Brand Logo</option>
             <option value="COVER">Hero Cover Image</option>
             <option value="EXTERIOR">Location Exterior</option>
             <option value="INTERIOR">Location Interior</option>
             <option value="PRODUCT">Showcase Product</option>
             <option value="SERVICE">Service Execution Snapshot</option>
             <option value="TEAM">Direct Team Imagery</option>
             <option value="VIDEO">Promotional Video</option>
           </select>
        </div>

        <div 
          className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'} border-dashed rounded-md transition-colors duration-200 cursor-pointer`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
        >
          <div className="space-y-1 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex text-sm text-gray-600 justify-center">
              <span className="relative bg-transparent rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                <span>Upload a file</span>
                <input ref={fileInputRef} type="file" className="sr-only" onChange={handleFileChange} accept="image/jpeg, image/png, image/webp, image/gif, video/mp4" />
              </span>
              <p className="pl-1">or drag and drop</p>
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, WEBP, MP4 up to 10MB</p>
            
            {selectedFile && (
               <div className="mt-4 p-2 bg-blue-100 rounded text-blue-800 text-sm font-medium">
                  Attached: {selectedFile.name}
               </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={resetState}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={isUploading || !selectedFile}>
            {isUploading ? 'Transferring Logic...' : 'Commit Upload To Network'}
          </Button>
        </div>

      </form>
    </Modal>
  );
};

export default UploadModal;
