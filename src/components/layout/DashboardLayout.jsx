import React, { useEffect } from 'react';
import { Outlet, useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../sidebar/Sidebar';
import TopAppBar from '../header/TopAppBar';
import { useBusinesses } from '../../context/BusinessContext';

const DashboardLayout = () => {
    const { businessId } = useParams();
    const navigate = useNavigate();
    const { businesses, setSelectedBusiness, selectedBusiness } = useBusinesses();

    useEffect(() => {
        if (businesses.length > 0) {
            const business = businesses.find(b => b.id === businessId);
            if (business) {
                setSelectedBusiness(business);
            } else {
                // Business not found, redirect to list
                navigate('/businesses');
            }
        }
    }, [businessId, businesses, navigate, setSelectedBusiness]);

    if (!selectedBusiness || selectedBusiness.id !== businessId) {
        return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading dashboard...</div>;
    }

    return (
        <div className="app-container">
            <TopAppBar />
            <div style={{ display: 'flex', flexDirection: 'row', height: 'calc(100vh - 64px)' }}>
                <Sidebar />
                <main className="main-content" style={{ flexGrow: 1, overflowY: 'auto', backgroundColor: '#f8f9fa' }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
