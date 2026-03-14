import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Badge from '../common/Badge';

const MediaPreviewModal = ({ isOpen, onClose, media, onDelete, onFeature }) => {
  if (!media) return null;

  const isVideo = media.mediaType === 'VIDEO' || media.fileType === 'video/mp4';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${media.mediaType} Asset Viewer`}>
       <div className="space-y-4">
          
          <div className="bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center min-h-[250px] relative border">
             {isVideo ? (
                 <video src={media.url} controls className="max-h-[60vh] object-contain" />
             ) : (
                 <img src={media.url} alt={`Asset detail`} className="max-h-[60vh] object-contain" />
             )}

             {media.isFeatured && (
                <div className="absolute top-2 left-2">
                   <Badge variant="blue">Featured Frame</Badge>
                </div>
             )}
          </div>

          <div className="bg-gray-50 border rounded-lg p-3 text-sm">
             <div className="grid grid-cols-2 gap-4">
                 <div><span className="text-gray-500 font-medium">Category:</span> {media.mediaType}</div>
                 <div><span className="text-gray-500 font-medium">Size:</span> {(media.size / 1024).toFixed(1)} KB</div>
                 <div><span className="text-gray-500 font-medium">Uploaded:</span> {new Date(media.createdAt).toLocaleDateString()}</div>
                 <div>
                    <span className="text-gray-500 font-medium mr-2">Status:</span> 
                    <Badge variant={media.status === 'APPROVED' ? 'success' : (media.status === 'PENDING' ? 'warning' : 'error')}>{media.status}</Badge>
                 </div>
             </div>
             
             {media.adminNotes && (
               <div className="mt-3 pt-3 border-t text-red-600">
                  <span className="font-semibold block">Moderator Interjection:</span>
                  {media.adminNotes}
               </div>
             )}
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
             <Button type="button" variant="danger" onClick={() => { onDelete(media._id); onClose(); }}>
                Destroy Asset
             </Button>
             
             <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={onClose}>Close Viewer</Button>
                
                {/* Cannot feature rejected files, and setting feature shouldn't duplicate heavily */}
                {!media.isFeatured && media.status === 'APPROVED' && (
                  <Button type="button" variant="primary" onClick={() => { onFeature(media._id); onClose(); }}>
                     Make Featured
                  </Button>
                )}
             </div>
          </div>

       </div>
    </Modal>
  );
};

export default MediaPreviewModal;
