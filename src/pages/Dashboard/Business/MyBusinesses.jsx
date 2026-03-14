import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { businessService } from '../../../services/businessService';
import BusinessCard from '../../../components/business/BusinessCard';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import Button from '../../../components/common/Button';
import toast from 'react-hot-toast';

const MyBusinesses = () => {
  const [businesses, setBusinesses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMyBusinesses = async () => {
      try {
        setIsLoading(true);
        const res = await businessService.getMyBusinesses();
        setBusinesses(res.data);
      } catch (error) {
        toast.error('Failed to load businesses');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyBusinesses();
  }, []);

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Businesses</h1>
        <Link to="/dashboard/businesses/new">
          <Button variant="primary">Add New Business</Button>
        </Link>
      </div>

      {businesses.length === 0 ? (
        <EmptyState 
           title="No Businesses Yet"
           description="You don't have any businesses linked to your account. Create your first profile to get started."
           action={
             <Link to="/dashboard/businesses/new">
               <Button className="mt-4">Create Business Profile</Button>
             </Link>
           }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map(business => (
            <BusinessCard key={business._id} business={business} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBusinesses;
