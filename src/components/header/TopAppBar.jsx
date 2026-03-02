import React from 'react';
import { Menu, Search, Grid, HelpCircle, Settings, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBusinesses } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';

const TopAppBar = () => {
    const navigate = useNavigate();
    const { selectedBusiness } = useBusinesses();
    const { user } = useAuth();

    return (
        <header className="top-app-bar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', height: '64px', borderBottom: '1px solid #e0e0e0', backgroundColor: '#fff', width: '100%', zIndex: 50 }}>
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/businesses')}
                    className="btn-icon text-gray-500 hover:bg-gray-100 rounded-full p-2 mr-1 transition"
                    title="Back to my businesses"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center p-1 bg-primary text-white" style={{ borderRadius: '4px', backgroundColor: '#1a73e8' }}>
                        <span style={{ fontWeight: 'bold', fontSize: '18px', padding: '0 4px' }}>ß</span>
                    </div>
                    <h1 className="text-h2" style={{ color: '#3c4043', fontSize: '1.25rem', fontWeight: 600, fontFamily: 'Google Sans, Roboto, Arial, sans-serif' }}>
                        {selectedBusiness ? selectedBusiness.name : 'Beta Business Profile'}
                    </h1>
                </div>
            </div>

            <div className="flex items-center justify-center" style={{ flex: 1, padding: '0 40px' }}>
                <div className="flex items-center" style={{
                    background: '#f1f3f4',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    width: '100%',
                    maxWidth: '500px',
                    margin: '0 auto',
                    transition: 'background-color 0.2s, box-shadow 0.2s',
                }}>
                    <Search size={20} color="#5f6368" style={{ marginRight: '16px' }} />
                    <input
                        type="text"
                        placeholder="Search business accounts..."
                        style={{
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            width: '100%',
                            fontSize: '15px',
                            fontFamily: 'Roboto, sans-serif',
                            color: '#202124'
                        }}
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="btn-icon p-2 hover:bg-gray-100 rounded-full transition"><HelpCircle size={24} color="#5f6368" /></button>
                <button className="btn-icon p-2 hover:bg-gray-100 rounded-full transition"><Settings size={24} color="#5f6368" /></button>
                <button className="btn-icon p-2 hover:bg-gray-100 rounded-full transition"><Grid size={24} color="#5f6368" /></button>
                <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#0f9d58',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontSize: '14px'
                }}>
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'B'}
                </div>
            </div>
        </header>
    );
};

export default TopAppBar;
