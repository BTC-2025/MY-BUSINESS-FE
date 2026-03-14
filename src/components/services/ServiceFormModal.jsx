import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { serviceService } from '../../services/serviceService';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';

const ServiceFormModal = ({ isOpen, onClose, businessId, editingService, onSuccess }) => {
  const isEditing = !!editingService;
  
  const [formData, setFormData] = useState({
      title: '',
      description: '',
      category: '',
      price: '',
      priceRange: false,
      duration: '',
      isFeatured: false,
      isActive: true
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
     if (isEditing && editingService) {
         setFormData({
             title: editingService.title || '',
             description: editingService.description || '',
             category: editingService.category || '',
             price: editingService.price || '',
             priceRange: editingService.priceRange || false,
             duration: editingService.duration || '',
             isFeatured: editingService.isFeatured || false,
             isActive: editingService.isActive !== false
         });
     } else {
         setFormData({
             title: '', description: '', category: '', price: '', priceRange: false, duration: '', isFeatured: false, isActive: true
         });
     }
  }, [isEditing, editingService, isOpen]);

  const handleChange = (e) => {
      const { name, value, type, checked } = e.target;
      setFormData(prev => ({
          ...prev,
          [name]: type === 'checkbox' ? checked : value
      }));
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          setIsSubmitting(true);
          
          const payload = {
              ...formData,
              price: Number(formData.price),
              duration: Number(formData.duration)
          };

          if (isEditing) {
              await serviceService.updateService(editingService._id, payload);
              toast.success('Service configuration updated');
          } else {
              payload.businessId = businessId;
              await serviceService.createService(payload);
              toast.success('Service successfully instantiated');
          }
          
          if (onSuccess) onSuccess();
          onClose();
      } catch (err) {
          toast.error(err.response?.data?.error || 'Failed to submit service schema');
      } finally {
          setIsSubmitting(false);
      }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Modify Architecture' : 'Map New Service'}>
       <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                 <label className="block text-sm font-medium text-gray-700">Display Title</label>
                 <Input 
                    name="title" 
                    value={formData.title} 
                    onChange={handleChange} 
                    placeholder="e.g. Basic Consultation" 
                    required 
                 />
              </div>

              <div className="sm:col-span-2">
                 <label className="block text-sm font-medium text-gray-700">Classification Node (Category)</label>
                 <Input 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange} 
                    placeholder="e.g. Consultations, Cleaning, Hardware" 
                    required 
                 />
              </div>

              <div>
                 <label className="block text-sm font-medium text-gray-700">Base Price (USD)</label>
                 <Input 
                    type="number"
                    name="price" 
                    value={formData.price} 
                    onChange={handleChange} 
                    min="0"
                    step="0.01"
                    placeholder="150" 
                    required 
                 />
              </div>

              <div>
                 <label className="block text-sm font-medium text-gray-700">Estimated Duration (Minutes)</label>
                 <Input 
                    type="number"
                    name="duration" 
                    value={formData.duration} 
                    onChange={handleChange} 
                    min="1"
                    placeholder="60" 
                    required 
                 />
              </div>
          </div>

          <div>
               <label className="block text-sm font-medium text-gray-700">Detailed Scope Description</label>
               <textarea
                   name="description"
                   value={formData.description}
                   onChange={handleChange}
                   rows={3}
                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                   placeholder="Describe what exactly is covered by this tier..."
               />
          </div>

          <div className="flex gap-4 pt-2">
             <div className="flex items-center">
                 <input
                     id="priceRange"
                     name="priceRange"
                     type="checkbox"
                     checked={formData.priceRange}
                     onChange={handleChange}
                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                 />
                 <label htmlFor="priceRange" className="ml-2 block text-sm text-gray-900">
                     Variable Price Constraint
                 </label>
             </div>
             
             <div className="flex items-center">
                 <input
                     id="isFeatured"
                     name="isFeatured"
                     type="checkbox"
                     checked={formData.isFeatured}
                     onChange={handleChange}
                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                 />
                 <label htmlFor="isFeatured" className="ml-2 block text-sm text-gray-900">
                     Highlight as Featured
                 </label>
             </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
             <Button type="button" variant="outline" onClick={onClose}>Cancel Modifications</Button>
             <Button type="submit" disabled={isSubmitting}>
                 {isSubmitting ? 'Evaluating...' : (isEditing ? 'Save Revisions' : 'Instantiate Profile')}
             </Button>
          </div>
       </form>
    </Modal>
  );
};

export default ServiceFormModal;
