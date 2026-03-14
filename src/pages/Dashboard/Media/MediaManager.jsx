import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { mediaService } from '../../../services/mediaService';
import { businessService } from '../../../services/businessService';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import UploadModal from '../../../components/media/UploadModal';
import MediaPreviewModal from '../../../components/media/MediaPreviewModal';

const MediaManager = () => {
   const [businesses, setBusinesses] = useState([]);
   const [targetBusiness, setTargetBusiness] = useState('');
   const [media, setMedia] = useState([]);
   const [isLoading, setIsLoading] = useState(true);

   const [activeTab, setActiveTab] = useState('ALL');
   const [isUploadOpen, setIsUploadOpen] = useState(false);
   
   // Previewer logic
   const [previewAsset, setPreviewAsset] = useState(null);

   useEffect(() => {
      fetchBusinesses();
   }, []);

   useEffect(() => {
      if (targetBusiness) fetchMedia();
      else setMedia([]);
      // eslint-disable-next-line
   }, [targetBusiness, activeTab]);

   const fetchBusinesses = async () => {
      try {
         setIsLoading(true);
         const res = await businessService.getMyBusinesses();
         setBusinesses(res.data);
         if (res.data.length > 0) setTargetBusiness(res.data[0]._id);
      } catch (err) {
         toast.error('Failed to locate eligible branches.');
      } finally {
         setIsLoading(false);
      }
   };

   const fetchMedia = async () => {
      try {
         setIsLoading(true);
         const filter = activeTab === 'ALL' ? '' : activeTab;
         const res = await mediaService.getMedia(targetBusiness, filter);
         setMedia(res.data);
      } catch (err) {
         toast.error('Failed to parse branch specific binaries.');
      } finally {
         setIsLoading(false);
      }
   };

   const handleDelete = async (id) => {
      if (!window.confirm('Eradicate binary? This cannot be reversed.')) return;
      try {
         await mediaService.deleteMedia(id);
         toast.success('Asset destructed globally');
         fetchMedia();
      } catch (err) {
         toast.error(err.response?.data?.error || 'Failed deleting file.');
      }
   };

   const handleFeature = async (id) => {
      try {
         await mediaService.setFeatured(id);
         toast.success('Asset promoted effectively.');
         fetchMedia();
      } catch(err) {
         toast.error(err.response?.data?.error || 'Failure mapping explicit toggle command.');
      }
   };

   if (isLoading && businesses.length === 0) return <Loader />;

   const TABS = ['ALL', 'LOGO', 'COVER', 'EXTERIOR', 'INTERIOR', 'PRODUCT', 'SERVICE', 'TEAM', 'VIDEO'];

   return (
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 space-y-6">
         
         <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-5">
            <div>
               <h1 className="text-3xl font-bold text-gray-900">Branch Media Gallery</h1>
               <p className="text-sm text-gray-500 mt-1">Populate explicit directories mapping local visual aesthetics publicly.</p>
            </div>
            
            <div className="flex gap-4">
               <div>
                  <select
                     value={targetBusiness}
                     onChange={(e) => setTargetBusiness(e.target.value)}
                     className="block w-64 pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm"
                  >
                     <option value="" disabled>-- Bind Media to Profile --</option>
                     {businesses.map(b => (
                        <option key={b._id} value={b._id}>{b.name}</option>
                     ))}
                  </select>
               </div>
               
               <Button onClick={() => setIsUploadOpen(true)} disabled={!targetBusiness} variant="primary">
                  Bulk Upload Binary
               </Button>
            </div>
         </div>

         {!targetBusiness ? (
             <EmptyState title="Target Identification Required" description="Please attach the overarching gallery logic to a specific business property via the dropdown menu above." />
         ) : (
            <div className="space-y-6">
               
               {/* Filters */}
               <div className="flex space-x-2 overflow-x-auto pb-2">
                  {TABS.map(tab => (
                     <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}
                     >
                        {tab}
                     </button>
                  ))}
               </div>

               {isLoading ? <Loader /> : (
                  media.length === 0 ? (
                     <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                        <span className="block text-4xl mb-4 text-gray-400">📸</span>
                        <h3 className="text-sm font-medium text-gray-900">Zero Linked Assets</h3>
                        <p className="mt-1 text-sm text-gray-500">There are no files classified specifically into this gallery layer.</p>
                     </div>
                  ) : (
                     <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:gap-x-8">
                        {media.map((asset) => (
                           <li key={asset._id} className="relative cursor-pointer group rounded-lg overflow-hidden border shadow-sm hover:shadow-md transition-shadow" onClick={() => setPreviewAsset(asset)}>
                              <div className="group block w-full aspect-w-10 aspect-h-7 bg-gray-100 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500 overflow-hidden relative">
                                 {asset.mediaType === 'VIDEO' || asset.fileType === 'video/mp4' ? (
                                    <video src={asset.url} className="object-cover w-full h-48 pointer-events-none" />
                                 ) : (
                                    <img src={asset.url} alt="" className="object-cover w-full h-48 pointer-events-none group-hover:opacity-75 transition-opacity duration-200" />
                                 )}
                                 
                                 {/* Status Iconography Overlap */}
                                 <div className="absolute top-2 right-2">
                                     <Badge variant={asset.status === 'APPROVED' ? 'success' : (asset.status === 'REJECTED' ? 'error' : 'warning')}>
                                        {asset.status === 'APPROVED' ? 'Active' : asset.status}
                                     </Badge>
                                 </div>

                                 {/* Category Chip Overlap */}
                                 <div className="absolute top-2 left-2">
                                    <Badge variant="gray">{asset.mediaType}</Badge>
                                 </div>

                                 {/* Banner identifying "Hero/Featured" */}
                                 {asset.isFeatured && (
                                    <div className="absolute bottom-0 w-full bg-blue-600 bg-opacity-80 text-white text-xs text-center py-1 font-medium">
                                       Featured Asset
                                    </div>
                                 )}
                              </div>
                           </li>
                        ))}
                     </ul>
                  )
               )}
            </div>
         )}

         {isUploadOpen && targetBusiness && (
            <UploadModal 
               isOpen={isUploadOpen}
               onClose={() => setIsUploadOpen(false)}
               businessId={targetBusiness}
               onSuccess={fetchMedia}
            />
         )}

         {previewAsset && (
            <MediaPreviewModal 
               isOpen={!!previewAsset}
               onClose={() => setPreviewAsset(null)}
               media={previewAsset}
               onDelete={handleDelete}
               onFeature={handleFeature}
            />
         )}

      </div>
   );
};

export default MediaManager;
