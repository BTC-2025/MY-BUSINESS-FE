import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBusinesses } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import { PlusCircle, Store, LogOut } from 'lucide-react';

const BusinessList = () => {
    const { businesses, setSelectedBusiness } = useBusinesses();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleSelectBusiness = (business) => {
        setSelectedBusiness(business);
        navigate(`/dashboard/${business.id}/home`);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="business-list-container">
            <header className="business-list-header">
                <div className="business-list-header-content">
                    <h1 className="text-h2" style={{ fontWeight: 'bold' }}>My Businesses</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-muted">Welcome, {user?.name || user?.email}</span>
                        <button
                            onClick={handleLogout}
                            className="btn-icon"
                            style={{ backgroundColor: 'var(--bg-hover)' }}
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </header>

            <main className="business-list-main">
                <div className="business-list-actions">
                    <button
                        onClick={() => navigate('/businesses/add')}
                        className="btn btn-primary flex items-center gap-2"
                    >
                        <PlusCircle size={20} />
                        Add New Business
                    </button>
                </div>

                {businesses.length === 0 ? (
                    <div className="empty-state">
                        <Store className="empty-icon" />
                        <h3 className="text-h3 mt-2" style={{ fontWeight: 500 }}>No businesses</h3>
                        <p className="text-muted mt-2">Get started by creating a new business profile.</p>
                        <div className="mt-4 flex justify-center mt-4">
                            <button
                                onClick={() => navigate('/businesses/add')}
                                className="btn btn-primary flex items-center gap-2"
                            >
                                <PlusCircle size={20} />
                                New Business
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="business-grid">
                        {businesses.map((business) => (
                            <div
                                key={business.id}
                                onClick={() => handleSelectBusiness(business)}
                                className="card business-card"
                            >
                                <div className="business-card-content">
                                    <div className="flex items-center">
                                        <div className="business-card-icon">
                                            <Store size={24} color="var(--color-primary)" />
                                        </div>
                                        <div style={{ marginLeft: '16px' }}>
                                            <h3 className="text-h3" style={{ fontWeight: 500, margin: 0 }}>
                                                {business.name}
                                            </h3>
                                            <p className="text-muted mt-2" style={{ margin: 0, fontSize: '14px' }}>{business.category}</p>
                                        </div>
                                    </div>
                                    <div className="business-card-footer mt-4 pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
                                        <p className="text-muted" style={{ fontSize: '14px' }}>
                                            <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Location:</span> {business.location}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default BusinessList;
