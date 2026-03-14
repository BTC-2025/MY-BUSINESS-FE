import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { serviceService } from '../../../services/serviceService';
import { businessService } from '../../../services/businessService';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import ServiceFormModal from '../../../components/services/ServiceFormModal';

const ServiceList = () => {
    const [businesses, setBusinesses] = useState([]);
    const [targetBusiness, setTargetBusiness] = useState('');
    
    const [services, setServices] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    
    // Filters
    const [categoryFilter, setCategoryFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] = useState(null);

    useEffect(() => {
        fetchBusinesses();
    }, []);

    useEffect(() => {
        if (targetBusiness) {
            fetchServices();
        } else {
            setServices([]);
        }
        // eslint-disable-next-line
    }, [targetBusiness, categoryFilter, statusFilter]);

    const fetchBusinesses = async () => {
        try {
            setIsLoading(true);
            const res = await businessService.getMyBusinesses();
            setBusinesses(res.data);
            if (res.data.length > 0) setTargetBusiness(res.data[0]._id);
        } catch (err) {
            toast.error('Failed to load eligible businesses.');
        } finally {
            setIsLoading(false);
        }
    };

    const fetchServices = async () => {
        try {
            setIsLoading(true);
            const filters = {};
            if (categoryFilter) filters.category = categoryFilter;
            if (statusFilter !== '') filters.isActive = statusFilter === 'active';
            
            const res = await serviceService.getServices(targetBusiness, filters);
            setServices(res.data);
            
            // Only update categories list if we aren't currently filtering by one,
            // to preserve the full dropdown list.
            if (!categoryFilter) {
               setCategories(res.categories || []);
            }
        } catch (err) {
            toast.error('Failed to load service combinations.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateNew = () => {
        setEditingService(null);
        setIsModalOpen(true);
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this service offering permanently?')) return;
        try {
            await serviceService.deleteService(id);
            toast.success('Successfully erased property mapping.');
            fetchServices();
        } catch (err) {
            toast.error('Deletion restricted.');
        }
    };

    const handleToggle = async (id, field) => {
        try {
            await serviceService.toggleFlag(id, field);
            toast.success('Property modified flag flipped successfully');
            fetchServices();
        } catch (err) {
            toast.error('Failed to intercept schema flags.');
        }
    };

    if (isLoading && businesses.length === 0) return <Loader />;

    return (
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 space-y-6">
            <div className="flex justify-between items-center pb-5 border-b border-gray-200">
                <div>
                   <h1 className="text-3xl font-bold text-gray-900">Service Catalog</h1>
                   <p className="text-sm text-gray-500 mt-1">Configure pricing menus and time expectations for customer clarity.</p>
                </div>
                
                <div className="flex gap-4">
                   <select
                       value={targetBusiness}
                       onChange={(e) => setTargetBusiness(e.target.value)}
                       className="block w-64 pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm"
                   >
                       <option value="" disabled>-- Select Profile --</option>
                       {businesses.map(b => (
                           <option key={b._id} value={b._id}>{b.name}</option>
                       ))}
                   </select>

                   <Button onClick={handleCreateNew} disabled={!targetBusiness} variant="primary">
                       + Synthesize Service
                   </Button>
                </div>
            </div>

            {!targetBusiness ? (
               <EmptyState title="Profile Synchronization Required" description="Choose an overarching business model via the master dropdown to manipulate child menus." />
            ) : (
               <div className="space-y-6">
                   {/* Filtration Layer */}
                   <div className="flex gap-4 p-4 bg-gray-50 rounded-lg border">
                       <div>
                           <label className="block text-xs font-medium text-gray-700">Filter by Classification</label>
                           <select 
                              className="mt-1 block w-48 pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                              value={categoryFilter}
                              onChange={(e) => setCategoryFilter(e.target.value)}
                           >
                               <option value="">All Categories</option>
                               {categories.map(cat => (
                                   <option key={cat} value={cat}>{cat}</option>
                               ))}
                           </select>
                       </div>
                       
                       <div>
                           <label className="block text-xs font-medium text-gray-700">Visibility Constraint</label>
                           <select 
                              className="mt-1 block w-48 pl-3 pr-10 py-2 border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                              value={statusFilter}
                              onChange={(e) => setStatusFilter(e.target.value)}
                           >
                               <option value="">Any Status</option>
                               <option value="active">Active Toggles</option>
                               <option value="inactive">Suspended Toggles</option>
                           </select>
                       </div>
                   </div>

                   {/* Master Iteration Render */}
                   {isLoading ? <Loader /> : (
                       services.length === 0 ? (
                           <div className="text-center py-10 bg-white shadow rounded-lg border">
                               <p className="text-sm text-gray-500">Zero catalogs discovered matching constraints.</p>
                               <Button variant="outline" className="mt-4" onClick={handleCreateNew}>Build Initial Configuration</Button>
                           </div>
                       ) : (
                           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                               {services.map((svc) => (
                                   <div key={svc._id} className="bg-white overflow-hidden shadow rounded-lg border flex flex-col justify-between">
                                       <div className="p-5">
                                           <div className="flex justify-between items-start mb-4">
                                               <Badge variant="gray">{svc.category}</Badge>
                                               <div className="flex gap-2">
                                                   {svc.isFeatured && <Badge variant="blue">⭐ Featured</Badge>}
                                                   {!svc.isActive && <Badge variant="error">⏸ Paused</Badge>}
                                               </div>
                                           </div>
                                           
                                           <h3 className="text-lg font-medium text-gray-900 truncate">{svc.title}</h3>
                                           <p className="mt-1 text-sm text-gray-500 line-clamp-2 min-h-[40px]">{svc.description || 'No descriptive context.'}</p>
                                           
                                           <div className="mt-4 flex justify-between items-center text-sm font-medium">
                                               <div className="text-green-600">
                                                   ${svc.price} {svc.priceRange && <span className="text-gray-400 font-normal">and up</span>}
                                               </div>
                                               <div className="text-gray-500 flex items-center">
                                                   <svg className="mr-1.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                   </svg>
                                                   {svc.duration} min
                                               </div>
                                           </div>
                                       </div>
                                       
                                       <div className="bg-gray-50 px-5 py-3 border-t flex justify-between">
                                           <div className="flex gap-2">
                                               <Button size="sm" variant="outline" onClick={() => handleEdit(svc)}>Edit</Button>
                                               <Button size="sm" variant="danger" onClick={() => handleDelete(svc._id)}>Drop</Button>
                                           </div>
                                           <div className="flex gap-2">
                                              <button 
                                                 title="Toggle Feature Banner"
                                                 className={`p-1.5 rounded-md ${svc.isFeatured ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-200 text-gray-500 hover:bg-yellow-50'} transition-colors`}
                                                 onClick={() => handleToggle(svc._id, 'isFeatured')}
                                              >
                                                 ★
                                              </button>
                                              <button 
                                                 title="Freeze Network Access"
                                                 className={`p-1.5 rounded-md ${svc.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'} transition-colors font-bold`}
                                                 onClick={() => handleToggle(svc._id, 'isActive')}
                                              >
                                                 ⏻
                                              </button>
                                           </div>
                                       </div>
                                   </div>
                               ))}
                           </div>
                       )
                   )}
               </div>
            )}

            {isModalOpen && targetBusiness && (
                <ServiceFormModal 
                   isOpen={isModalOpen}
                   onClose={() => setIsModalOpen(false)}
                   businessId={targetBusiness}
                   editingService={editingService}
                   onSuccess={fetchServices}
                />
            )}
        </div>
    );
};

export default ServiceList;
